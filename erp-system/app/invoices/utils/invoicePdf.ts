import type { Invoice } from "../types/invoice";

// A4 dimensions
const A4_W_MM = 210;
const A4_H_MM = 297;
// A4 width in px at 96 dpi  (1 inch = 25.4 mm,  210 mm / 25.4 * 96 ≈ 794)
const A4_W_PX = 794;

// ─── Build invoice HTML from raw Invoice data ─────────────────────────────────

function fmt(n: number) {
  return (
    "₹" +
    n.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

function buildInvoiceHTML(invoice: Invoice): string {
  const seller = invoice.sellerDetails;
  const customer = invoice.customerDetails;

  const items = invoice.items.filter(
    (i) => i.description?.trim() || i.unitPrice > 0
  );

  const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const gst = items.reduce(
    (s, i) => s + i.quantity * i.unitPrice * ((i.gstRate ?? 18) / 100),
    0
  );
  const total = subtotal + gst;

  const itemRows = items
    .map((item, idx) => {
      const taxable = item.quantity * item.unitPrice;
      const gstAmt = taxable * ((item.gstRate ?? 18) / 100);
      const rowTotal = taxable + gstAmt;
      return `
      <tr>
        <td style="border:1px solid #000;padding:6px;text-align:center">${idx + 1}</td>
        <td style="border:1px solid #000;padding:6px">${item.description}</td>
        <td style="border:1px solid #000;padding:6px;text-align:center">${item.quantity}</td>
        <td style="border:1px solid #000;padding:6px;text-align:right">${fmt(item.unitPrice)}</td>
        <td style="border:1px solid #000;padding:6px;text-align:right">${fmt(taxable)}</td>
        <td style="border:1px solid #000;padding:6px;text-align:center">${item.gstRate ?? 18}%</td>
        <td style="border:1px solid #000;padding:6px;text-align:right">${fmt(gstAmt)}</td>
        <td style="border:1px solid #000;padding:6px;text-align:right;font-weight:600">${fmt(rowTotal)}</td>
      </tr>`;
    })
    .join("");

  const emptyCell = '<td style="border:1px solid #000;border-top:none"></td>';

  return `
<div id="invoice-pdf-target" style="
  width:${A4_W_PX}px;
  background:#fff;
  color:#000;
  font-family:Arial,Helvetica,sans-serif;
  font-size:13px;
  line-height:1.5;
  padding:32px;
  box-sizing:border-box;
">
  <!-- HEADER -->
  <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #000;padding-bottom:12px;margin-bottom:12px">
    <div>
      <div style="font-size:28px;font-weight:900;color:#1e1b4b">${seller?.businessName || "DIGITAL EXPANSION"}</div>
      <div style="background:#0d9488;color:#fff;padding:4px 10px;margin-top:6px;font-weight:600;font-size:12px;display:inline-block">
        Manufacturing &amp; Supply of Precision Press Tool &amp; Room Component
      </div>
      <div style="margin-top:8px;font-size:12px;line-height:1.7">
        <div>${seller?.address || ""}</div>
        <div>${seller?.city || ""}${seller?.city && seller?.state ? ", " : ""}${seller?.state || ""} ${seller?.postalCode || ""}</div>
        <div>${seller?.email || ""}</div>
        <div>${seller?.phone || ""}</div>
      </div>
    </div>
    <div style="text-align:right;font-size:12px">
      <div>Tel: ${seller?.phone || ""}</div>
      <div>Email: ${seller?.email || ""}</div>
    </div>
  </div>

  <!-- PAN + TITLE BAR -->
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;border:1px solid #000;margin-bottom:12px;background:#f9fafb">
    <div style="padding:6px 10px;border-right:1px solid #000;font-weight:700">PAN: ${seller?.panNumber || ""}</div>
    <div style="padding:6px 10px;border-right:1px solid #000;text-align:center;font-weight:900;font-size:18px;letter-spacing:2px;color:#374151">TAX INVOICE</div>
    <div style="padding:6px 10px;text-align:center;font-weight:700;color:#6b7280">ORIGINAL FOR RECIPIENT</div>
  </div>

  <!-- CUSTOMER + INVOICE INFO -->
  <div style="display:grid;grid-template-columns:1fr 1fr;border:1px solid #000;margin-bottom:16px">
    <div style="border-right:1px solid #000">
      <div style="font-weight:700;text-align:center;border-bottom:1px solid #000;padding:6px;background:#f9fafb">Customer Detail</div>
      <div style="padding:10px;font-size:12px;line-height:2">
        <div><b>M/S:</b> ${invoice.client || customer?.customerName || "Customer"}</div>
        <div><b>Address:</b> ${customer?.address || ""}</div>
        <div><b>City:</b> ${customer?.city || ""}${customer?.postalCode ? " - " + customer.postalCode : ""}</div>
        <div><b>Phone:</b> ${customer?.phone || ""}</div>
        <div><b>GSTIN:</b> ${customer?.gstNumber || ""}</div>
        <div><b>State:</b> ${customer?.state || ""}</div>
      </div>
    </div>
    <div style="padding:12px;font-size:12px;display:flex;flex-direction:column;justify-content:center;gap:6px">
      <div style="display:flex;justify-content:space-between;border-bottom:1px solid #e5e7eb;padding-bottom:4px">
        <span style="font-weight:600">Invoice No:</span><span>${invoice.invoiceNumber}</span>
      </div>
      <div style="display:flex;justify-content:space-between;border-bottom:1px solid #e5e7eb;padding-bottom:4px">
        <span style="font-weight:600">Invoice Date:</span><span>${invoice.issueDate}</span>
      </div>
      ${
        invoice.dueDate && invoice.status !== "PAID"
          ? `<div style="display:flex;justify-content:space-between;border-bottom:1px solid #e5e7eb;padding-bottom:4px">
               <span style="font-weight:600">Due Date:</span><span>${invoice.dueDate}</span>
             </div>`
          : ""
      }
      <div style="display:flex;justify-content:space-between">
        <span style="font-weight:600">Status:</span><span style="font-weight:700">${invoice.status}</span>
      </div>
    </div>
  </div>

  <!-- ITEMS TABLE -->
  <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:12px">
    <thead>
      <tr style="background:#f3f4f6">
        <th style="border:1px solid #000;padding:6px;width:36px">Sr.</th>
        <th style="border:1px solid #000;padding:6px;text-align:left">Product / Service</th>
        <th style="border:1px solid #000;padding:6px;width:48px">Qty</th>
        <th style="border:1px solid #000;padding:6px;width:80px;text-align:right">Rate</th>
        <th style="border:1px solid #000;padding:6px;width:90px;text-align:right">Taxable</th>
        <th style="border:1px solid #000;padding:6px;width:60px">GST %</th>
        <th style="border:1px solid #000;padding:6px;width:80px;text-align:right">GST Amt</th>
        <th style="border:1px solid #000;padding:6px;width:90px;text-align:right">Total</th>
      </tr>
    </thead>
    <tbody>
      ${itemRows}
      <tr style="height:60px">${Array(8).fill(emptyCell).join("")}</tr>
    </tbody>
  </table>

  <!-- TOTALS + BANK -->
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
    <div style="border:1px solid #000">
      <div style="font-weight:700;padding:6px 10px;background:#f9fafb;border-bottom:1px solid #000">Bank Details</div>
      <div style="padding:10px;font-size:12px;line-height:2">
        <div><b>Bank Name:</b> ICICI Bank</div>
        <div><b>Branch:</b> Surat</div>
        <div><b>Account Number:</b> XXXXXXXX</div>
        <div><b>IFSC Code:</b> XXXXXXXX</div>
      </div>
    </div>
    <div style="border:1px solid #000;padding:14px;font-size:12px;display:flex;flex-direction:column;gap:8px">
      <div style="display:flex;justify-content:space-between"><span>Taxable Amount</span><span>${fmt(subtotal)}</span></div>
      <div style="display:flex;justify-content:space-between"><span>Total GST</span><span>${fmt(gst)}</span></div>
      <div style="display:flex;justify-content:space-between;margin-top:8px;padding-top:8px;border-top:2px solid #000;font-weight:900;font-size:15px">
        <span>Grand Total</span><span>${fmt(total)}</span>
      </div>
    </div>
  </div>

  <!-- AMOUNT IN WORDS -->
  <div style="border:1px solid #000;padding:8px 12px;font-size:12px;margin-bottom:16px;background:#f9fafb">
    <b>Total In Words:</b> Rupees ${total.toLocaleString("en-IN", { minimumFractionDigits: 2 })} Only
  </div>

  ${
    invoice.notes
      ? `<div style="border:1px solid #000;padding:8px 12px;font-size:12px;margin-bottom:16px">
           <b>Notes:</b> ${invoice.notes}
         </div>`
      : ""
  }

  <!-- TERMS + SIGNATURE -->
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:flex-end">
    <div style="border:1px solid #000;padding:10px;font-size:11px">
      <div style="font-weight:700;margin-bottom:4px">Terms and Conditions</div>
      <ul style="margin:0;padding-left:16px;line-height:1.8">
        <li>Goods once sold will not be taken back.</li>
        <li>Interest @ 18% p.a. will be charged if payment is not made within the stipulated time.</li>
        <li>Subject to local jurisdiction.</li>
      </ul>
    </div>
    <div style="text-align:center;padding-top:40px">
      <div style="font-weight:700;border-top:1px solid #000;padding-top:6px;display:inline-block;min-width:160px">Authorised Signatory</div>
    </div>
  </div>
</div>`;
}

// ─── Slice a canvas into A4 pages ─────────────────────────────────────────────

async function canvasToA4PDF(
  canvas: HTMLCanvasElement,
  invoiceNumber: string
) {
  const { default: jsPDF } = await import("jspdf");

  // px per mm at scale=3  →  (96 * 3) / 25.4
  const pxPerMm = (96 * 3) / 25.4;
  const contentHeightMm = canvas.height / pxPerMm;

  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  let yOffsetMm = 0;
  while (yOffsetMm < contentHeightMm) {
    if (yOffsetMm > 0) pdf.addPage();

    const sliceH = Math.min(A4_H_MM, contentHeightMm - yOffsetMm);
    const srcY = Math.round((yOffsetMm / contentHeightMm) * canvas.height);
    const srcH = Math.round((sliceH / contentHeightMm) * canvas.height);

    // Crop slice into a temp canvas
    const sliceCanvas = document.createElement("canvas");
    sliceCanvas.width = canvas.width;
    sliceCanvas.height = srcH;
    const ctx = sliceCanvas.getContext("2d")!;
    ctx.drawImage(canvas, 0, srcY, canvas.width, srcH, 0, 0, canvas.width, srcH);

    pdf.addImage(
      sliceCanvas.toDataURL("image/png"),
      "PNG",
      0,
      0,
      A4_W_MM,
      sliceH
    );

    yOffsetMm += A4_H_MM;
  }

  return { pdf, filename: `Invoice-${invoiceNumber}.pdf` };
}

// ─── Public: download PDF directly from Invoice data (no modal needed) ────────

export async function downloadInvoicePDF(invoice: Invoice): Promise<void> {
  const { default: html2canvas } = await import("html2canvas");

  // Mount offscreen container
  const container = document.createElement("div");
  container.style.cssText =
    "position:fixed;left:-9999px;top:0;z-index:-1;background:#fff;";
  container.innerHTML = buildInvoiceHTML(invoice);
  document.body.appendChild(container);

  const el = container.querySelector("#invoice-pdf-target") as HTMLElement;

  // Let fonts/images settle
  await new Promise((r) => setTimeout(r, 250));

  const canvas = await html2canvas(el, {
    scale: 3,
    useCORS: true,
    allowTaint: true,
    backgroundColor: "#ffffff",
    logging: false,
    windowWidth: A4_W_PX,
  });

  document.body.removeChild(container);

  const { pdf, filename } = await canvasToA4PDF(canvas, invoice.invoiceNumber);
  pdf.save(filename);
}

// ─── Public: download PDF from visible #invoice-preview element (preview modal) ─

export async function downloadInvoicePDFById(
  invoiceNumber: string
): Promise<void> {
  const { default: html2canvas } = await import("html2canvas");

  const el = document.getElementById("invoice-preview");
  if (!el)
    throw new Error(
      "Invoice preview element not found. Open the preview first."
    );

  const clone = el.cloneNode(true) as HTMLElement;
  const container = document.createElement("div");
  container.style.cssText = `position:fixed;left:-9999px;top:0;width:${A4_W_PX}px;background:#fff;z-index:-1;`;
  container.appendChild(clone);
  document.body.appendChild(container);

  await new Promise((r) => setTimeout(r, 300));

  const canvas = await html2canvas(clone, {
    scale: 3,
    useCORS: true,
    allowTaint: true,
    backgroundColor: "#ffffff",
    logging: false,
    windowWidth: A4_W_PX,
  });

  document.body.removeChild(container);

  const { pdf, filename } = await canvasToA4PDF(canvas, invoiceNumber);
  pdf.save(filename);
}
