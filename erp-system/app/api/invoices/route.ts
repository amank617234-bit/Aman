import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { processInvoiceCreation } from "./services/invoiceService";

export async function GET() {
  try {
    const invoices = await prisma.invoice.findMany({
      orderBy: { created_at: "desc" },
      include: {
        customer: true,
        customer_profile: true,
        seller_profile: true,
        invoiceitem: {
          include: {
            gstrate: true,
            product: true,
          },
        },
      },
    });

    const formatted = invoices.map((inv) => ({
      id: String(inv.id),
      invoiceNumber: inv.invoice_number,
      client:
        inv.customer_profile?.customer_name ||
        inv.customer?.name ||
        "Unknown",
      email:
        inv.customer_profile?.email || inv.customer?.email || "",
      company: inv.customer_profile?.company_name || "",
      amount: Number(inv.subtotal ?? 0),
      taxAmount: Number(inv.tax_amount ?? 0),
      totalAmount: Number(inv.total_amount ?? 0),
      status: inv.status as string,
      paymentMethod: "",
      issueDate: inv.invoice_date
        ? inv.invoice_date.toISOString().slice(0, 10)
        : "",
      dueDate: inv.due_date
        ? inv.due_date.toISOString().slice(0, 10)
        : "",
      createdAt: inv.created_at.toISOString(),
      updatedAt: inv.updated_at.toISOString(),
      createdBy: String(inv.created_by),
      notes: inv.notes || "",
      terms: inv.terms || "",
      items: inv.invoiceitem.map((item) => ({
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
    }));

    return NextResponse.json(formatted);
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to fetch invoices" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const invoice = await processInvoiceCreation(body);

    return NextResponse.json({
      success: true,
      invoice,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to create invoice",
      },
      { status: 500 }
    );
  }
}
