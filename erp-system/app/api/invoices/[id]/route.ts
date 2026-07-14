import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { updateInvoice } from "../services/invoiceService";

// ─── Shared include for a single invoice ─────────────────────────────────────

const INVOICE_INCLUDE = {
  customer: true,
  customer_profile: true,
  seller_profile: true,
  invoiceitem: {
    include: {
      gstrate: true,
      product: true,
    },
  },
} as const;

function formatInvoice(inv: any) {
  return {
    id: String(inv.id),
    invoiceNumber: inv.invoice_number,
    client:
      inv.customer_profile?.customer_name || inv.customer?.name || "Unknown",
    email: inv.customer_profile?.email || inv.customer?.email || "",
    company: inv.customer_profile?.company_name || "",
    amount: Number(inv.subtotal ?? 0),
    taxAmount: Number(inv.tax_amount ?? 0),
    totalAmount: Number(inv.total_amount ?? 0),
    status: inv.status as string,
    paymentMethod: "",
    issueDate: inv.invoice_date
      ? inv.invoice_date.toISOString().slice(0, 10)
      : "",
    dueDate: inv.due_date ? inv.due_date.toISOString().slice(0, 10) : "",
    createdAt: inv.created_at.toISOString(),
    updatedAt: inv.updated_at.toISOString(),
    createdBy: String(inv.created_by),
    notes: inv.notes || "",
    terms: inv.terms || "",
    items: inv.invoiceitem.map((item: any) => ({
      id: String(item.id),
      description: item.description || item.product?.name || "",
      quantity: Number(item.quantity),
      unitPrice: Number(item.unit_price),
      gstRate: Number(item.gstrate?.percentage ?? 0),
      subtotal: Number(item.subtotal),
      taxAmount: Number(item.tax_amount),
      totalAmount: Number(item.total_amount),
    })),
    sellerDetails: inv.seller_profile
      ? {
          businessName: inv.seller_profile.business_name,
          contactName: inv.seller_profile.contact_name,
          email: inv.seller_profile.email || "",
          phone: inv.seller_profile.phone || "",
          gstNumber: inv.seller_profile.gst_number || "",
          panNumber: inv.seller_profile.pan_number || "",
          address: inv.seller_profile.address || "",
          city: inv.seller_profile.city || "",
          state: inv.seller_profile.state || "",
          postalCode: inv.seller_profile.postal_code || "",
        }
      : null,
    customerDetails: inv.customer_profile
      ? {
          customerName: inv.customer_profile.customer_name,
          companyName: inv.customer_profile.company_name || "",
          email: inv.customer_profile.email || "",
          phone: inv.customer_profile.phone || "",
          gstNumber: inv.customer_profile.gst_number || "",
          panNumber: inv.customer_profile.pan_number || "",
          address: inv.customer_profile.address || "",
          city: inv.customer_profile.city || "",
          state: inv.customer_profile.state || "",
          postalCode: inv.customer_profile.postal_code || "",
        }
      : null,
  };
}

// ─── GET /api/invoices/[id] ───────────────────────────────────────────────────

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params;
    const id = Number(idStr);
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid invoice ID" }, { status: 400 });
    }

    const inv = await prisma.invoice.findUnique({
      where: { id },
      include: INVOICE_INCLUDE,
    });

    if (!inv) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }

    return NextResponse.json(formatInvoice(inv));
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to fetch invoice" },
      { status: 500 }
    );
  }
}

// ─── PATCH /api/invoices/[id] — status / notes / terms / dueDate only ────────

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params;
    const id = Number(idStr);
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid invoice ID" }, { status: 400 });
    }

    const body = await request.json();
    const updateData: Record<string, unknown> = { updated_at: new Date() };

    if (body.status) updateData.status = body.status.toUpperCase();
    if (body.notes !== undefined) updateData.notes = body.notes;
    if (body.terms !== undefined) updateData.terms = body.terms;
    if (body.dueDate !== undefined) {
      updateData.due_date = body.dueDate ? new Date(body.dueDate) : null;
    }

    const updated = await prisma.invoice.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      status: updated.status,
      id: updated.id,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to update invoice" },
      { status: 500 }
    );
  }
}

// ─── PUT /api/invoices/[id] — full edit (items + amounts) ────────────────────

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params;
    const id = Number(idStr);
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid invoice ID" }, { status: 400 });
    }

    const body = await request.json();
    await updateInvoice(id, body);

    const updated = await prisma.invoice.findUnique({
      where: { id },
      include: INVOICE_INCLUDE,
    });

    return NextResponse.json({ success: true, invoice: formatInvoice(updated) });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to update invoice" },
      { status: 500 }
    );
  }
}

// ─── DELETE /api/invoices/[id] ────────────────────────────────────────────────

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params;
    const id = Number(idStr);
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid invoice ID" }, { status: 400 });
    }

    await prisma.$transaction(async (tx) => {
      await tx.invoiceitem.deleteMany({ where: { invoice_id: id } });
      await tx.invoice.delete({ where: { id } });
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to delete invoice" },
      { status: 500 }
    );
  }
}
