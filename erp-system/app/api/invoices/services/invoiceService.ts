import { prisma } from "@/lib/db/prisma";

// ─── Shared helpers ───────────────────────────────────────────────────────────

const normalizeAlphaNum = (value?: string) =>
  value ? value.toUpperCase().replace(/[^A-Z0-9]/g, "") : undefined;
const sanitizeGstNumber = (value?: string) =>
  normalizeAlphaNum(value)?.slice(0, 15) ?? null;
const sanitizePanNumber = (value?: string) =>
  normalizeAlphaNum(value)?.slice(0, 10) ?? null;

async function getOrCreateTenant(body: any) {
  let tenant = await prisma.tenant.findFirst();
  if (!tenant) {
    tenant = await prisma.tenant.create({
      data: {
        business_name:
          body.sellerDetails?.businessName ||
          body.customerDetails?.companyName ||
          "",
        email: body.sellerDetails?.email || `tenant-${Date.now()}@local`,
        updated_at: new Date(),
      },
    });
  }
  return tenant;
}

async function generateUniqueInvoiceNumber(tenantId: number): Promise<string> {
  let invoiceNumber = "";
  let existing = null;
  let attempts = 0;
  do {
    invoiceNumber = String(Math.floor(100000 + Math.random() * 900000));
    existing = await prisma.invoice.findFirst({
      where: { tenant_id: tenantId, invoice_number: invoiceNumber },
    });
    attempts += 1;
  } while (existing && attempts < 10);

  if (existing) {
    throw new Error(
      "Unable to generate a unique invoice number. Please try again."
    );
  }
  return invoiceNumber;
}

async function getOrCreateUnit() {
  return (
    (await prisma.unitofmeasure.findFirst({ where: { symbol: "PCS" } })) ||
    (await prisma.unitofmeasure.create({
      data: { name: "Piece", symbol: "PCS" },
    }))
  );
}

async function getOrCreateGstRate(tenantId: number, gstPercent: number) {
  let gstRate = await prisma.gstrate.findFirst({
    where: { tenant_id: tenantId, percentage: gstPercent },
  });
  if (!gstRate) {
    gstRate = await prisma.gstrate.create({
      data: {
        tenant_id: tenantId,
        percentage: gstPercent,
        name: `GST ${gstPercent}%`,
        updated_at: new Date(),
      },
    });
  }
  return gstRate;
}

async function getOrCreateProduct(
  tenantId: number,
  description: string,
  index: number,
  rate: number,
  gstRateId: number,
  unitId: number
) {
  const name = description || `Product ${index + 1}`;
  let product = await prisma.product.findFirst({
    where: { tenant_id: tenantId, name },
  });
  if (!product) {
    product = await prisma.product.create({
      data: {
        tenant_id: tenantId,
        sku: `SKU-${Date.now()}-${index + 1}`,
        name,
        description: description || null,
        unit_id: unitId,
        cost_price: rate,
        selling_price: rate,
        gst_rate_id: gstRateId,
        quantity_in_stock: 0,
        updated_at: new Date(),
      },
    });
  }
  return product;
}

// ─── Create invoice ───────────────────────────────────────────────────────────

export async function processInvoiceCreation(body: any) {
  const tenant = await getOrCreateTenant(body);

  const invoiceNumber =
    body.invoiceNumber && /^[0-9]{6}$/.test(body.invoiceNumber)
      ? body.invoiceNumber
      : await generateUniqueInvoiceNumber(tenant.id);

  // Create seller profile
  const sellerProfile = await prisma.sellerProfile.create({
    data: {
      tenant_id: tenant.id,
      business_name: body.sellerDetails?.businessName || "",
      contact_name: body.sellerDetails?.contactName || "",
      email: body.sellerDetails?.email || null,
      phone: body.sellerDetails?.phone || null,
      gst_number: sanitizeGstNumber(body.sellerDetails?.gstNumber),
      pan_number: sanitizePanNumber(body.sellerDetails?.panNumber),
      address: body.sellerDetails?.address || null,
      city: body.sellerDetails?.city || null,
      state: body.sellerDetails?.state || null,
      postal_code: body.sellerDetails?.postalCode || null,
      country: body.sellerDetails?.country || "India",
      bank_account: body.sellerDetails?.bankAccount || null,
      ifsc_code: body.sellerDetails?.ifscCode || null,
    },
  });

  // Create customer profile
  const customerProfile = await prisma.invoiceCustomerProfile.create({
    data: {
      tenant_id: tenant.id,
      customer_name: body.customerDetails?.customerName || "",
      company_name: body.customerDetails?.companyName || null,
      email: body.customerDetails?.email || null,
      phone: body.customerDetails?.phone || null,
      gst_number: sanitizeGstNumber(body.customerDetails?.gstNumber),
      pan_number: sanitizePanNumber(body.customerDetails?.panNumber),
      address: body.customerDetails?.address || null,
      city: body.customerDetails?.city || null,
      state: body.customerDetails?.state || null,
      postal_code: body.customerDetails?.postalCode || null,
      country: body.customerDetails?.country || "India",
    },
  });

  // Create or find customer record
  const customerRecord = await prisma.customer.create({
    data: {
      tenant_id: tenant.id,
      name:
        body.customerDetails?.customerName ||
        body.customerDetails?.companyName ||
        "Guest Customer",
      email: body.customerDetails?.email || null,
      phone: body.customerDetails?.phone || null,
      gst_number: body.customerDetails?.gstNumber || null,
      status: "ACTIVE",
      updated_at: new Date(),
    },
  });

  const creator = await prisma.user.findFirst();

  // Calculate totals from items
  const items = body.items || [];
  let computedSubtotal = 0;
  let computedTaxAmount = 0;
  for (const item of items) {
    const qty = Number(item.qty || 0);
    const rate = Number(item.rate || 0);
    const gstRate = Number(item.gstRate ?? item.gstPercent ?? 0);
    const itemSubtotal = qty * rate;
    const itemTax = itemSubtotal * (gstRate / 100);
    computedSubtotal += itemSubtotal;
    computedTaxAmount += itemTax;
  }
  const penaltyAmount = Number(body.penaltyAmount || 0);
  const computedTotal = computedSubtotal + computedTaxAmount + penaltyAmount;

  // Create invoice — link seller + customer profiles
  const invoice = await prisma.invoice.create({
    data: {
      tenant_id: tenant.id,
      customer_id: customerRecord.id,
      seller_profile_id: sellerProfile.id,
      customer_profile_id: customerProfile.id,
      invoice_number: invoiceNumber,
      invoice_date: new Date(body.invoiceDate || new Date()),
      due_date: body.dueDate ? new Date(body.dueDate) : null,
      status: (body.status || "DRAFT").toUpperCase() as any,
      penalty_amount: penaltyAmount,
      subtotal: computedSubtotal,
      tax_amount: computedTaxAmount,
      total_amount: computedTotal,
      notes: body.notes || null,
      terms: body.terms || null,
      created_by: creator?.id ?? 1,
      updated_at: new Date(),
    },
  });

  const unit = await getOrCreateUnit();

  // Create invoice items with correct GST
  for (const [index, item] of items.entries()) {
    const quantity = Number(item.qty || 0);
    const rate = Number(item.rate || 0);
    const gstPercent = Number(item.gstRate ?? item.gstPercent ?? 0);
    const subtotalValue = quantity * rate;
    const taxValue = subtotalValue * (gstPercent / 100);
    const totalValue = subtotalValue + taxValue;

    const gstRate = await getOrCreateGstRate(tenant.id, gstPercent);
    const product = await getOrCreateProduct(
      tenant.id,
      item.description || "",
      index,
      rate,
      gstRate.id,
      unit.id
    );

    await prisma.invoiceitem.create({
      data: {
        invoice_id: invoice.id,
        product_id: product.id,
        gst_rate_id: gstRate.id,
        quantity,
        unit_price: rate,
        subtotal: subtotalValue,
        tax_amount: taxValue,
        total_amount: totalValue,
        description: item.description || null,
        updated_at: new Date(),
      },
    });
  }

  return invoice;
}

// ─── Update invoice (full edit) ───────────────────────────────────────────────

export async function updateInvoice(id: number, body: any) {
  const tenant = await getOrCreateTenant(body);

  // Calculate totals from items
  const items = body.items || [];
  let computedSubtotal = 0;
  let computedTaxAmount = 0;
  for (const item of items) {
    const qty = Number(item.qty || 0);
    const rate = Number(item.rate || 0);
    const gstRate = Number(item.gstRate ?? item.gstPercent ?? 0);
    const itemSubtotal = qty * rate;
    const itemTax = itemSubtotal * (gstRate / 100);
    computedSubtotal += itemSubtotal;
    computedTaxAmount += itemTax;
  }
  const penaltyAmount = Number(body.penaltyAmount || 0);
  const computedTotal = computedSubtotal + computedTaxAmount + penaltyAmount;

  // Update or create seller profile
  const existingInvoice = await prisma.invoice.findUnique({
    where: { id },
    include: { seller_profile: true, customer_profile: true },
  });

  let sellerProfileId = existingInvoice?.seller_profile_id ?? null;
  let customerProfileId = existingInvoice?.customer_profile_id ?? null;

  if (body.sellerDetails) {
    const sellerData = {
      business_name: body.sellerDetails.businessName || "",
      contact_name: body.sellerDetails.contactName || "",
      email: body.sellerDetails.email || null,
      phone: body.sellerDetails.phone || null,
      gst_number: sanitizeGstNumber(body.sellerDetails.gstNumber),
      pan_number: sanitizePanNumber(body.sellerDetails.panNumber),
      address: body.sellerDetails.address || null,
      city: body.sellerDetails.city || null,
      state: body.sellerDetails.state || null,
      postal_code: body.sellerDetails.postalCode || null,
      country: body.sellerDetails.country || "India",
      bank_account: body.sellerDetails.bankAccount || null,
      ifsc_code: body.sellerDetails.ifscCode || null,
    };
    if (sellerProfileId) {
      await prisma.sellerProfile.update({
        where: { id: sellerProfileId },
        data: sellerData,
      });
    } else {
      const newProfile = await prisma.sellerProfile.create({
        data: { tenant_id: tenant.id, ...sellerData },
      });
      sellerProfileId = newProfile.id;
    }
  }

  if (body.customerDetails) {
    const customerData = {
      customer_name: body.customerDetails.customerName || "",
      company_name: body.customerDetails.companyName || null,
      email: body.customerDetails.email || null,
      phone: body.customerDetails.phone || null,
      gst_number: sanitizeGstNumber(body.customerDetails.gstNumber),
      pan_number: sanitizePanNumber(body.customerDetails.panNumber),
      address: body.customerDetails.address || null,
      city: body.customerDetails.city || null,
      state: body.customerDetails.state || null,
      postal_code: body.customerDetails.postalCode || null,
      country: body.customerDetails.country || "India",
    };
    if (customerProfileId) {
      await prisma.invoiceCustomerProfile.update({
        where: { id: customerProfileId },
        data: customerData,
      });
    } else {
      const newProfile = await prisma.invoiceCustomerProfile.create({
        data: { tenant_id: tenant.id, ...customerData },
      });
      customerProfileId = newProfile.id;
    }
  }

  // Update invoice header
  const updatedInvoice = await prisma.invoice.update({
    where: { id },
    data: {
      seller_profile_id: sellerProfileId,
      customer_profile_id: customerProfileId,
      invoice_date: body.invoiceDate ? new Date(body.invoiceDate) : undefined,
      due_date: body.dueDate ? new Date(body.dueDate) : null,
      status: body.status ? (body.status.toUpperCase() as any) : undefined,
      penalty_amount: penaltyAmount,
      subtotal: computedSubtotal,
      tax_amount: computedTaxAmount,
      total_amount: computedTotal,
      notes: body.notes ?? null,
      terms: body.terms ?? null,
      updated_at: new Date(),
    },
  });

  // Replace all items
  if (items.length > 0) {
    await prisma.invoiceitem.deleteMany({ where: { invoice_id: id } });

    const unit = await getOrCreateUnit();

    for (const [index, item] of items.entries()) {
      const quantity = Number(item.qty || 0);
      const rate = Number(item.rate || 0);
      const gstPercent = Number(item.gstRate ?? item.gstPercent ?? 0);
      const subtotalValue = quantity * rate;
      const taxValue = subtotalValue * (gstPercent / 100);
      const totalValue = subtotalValue + taxValue;

      const gstRate = await getOrCreateGstRate(tenant.id, gstPercent);
      const product = await getOrCreateProduct(
        tenant.id,
        item.description || "",
        index,
        rate,
        gstRate.id,
        unit.id
      );

      await prisma.invoiceitem.create({
        data: {
          invoice_id: id,
          product_id: product.id,
          gst_rate_id: gstRate.id,
          quantity,
          unit_price: rate,
          subtotal: subtotalValue,
          tax_amount: taxValue,
          total_amount: totalValue,
          description: item.description || null,
          updated_at: new Date(),
        },
      });
    }
  }

  return updatedInvoice;
}
