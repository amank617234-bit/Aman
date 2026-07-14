"use client";

import { useInvoicePreview } from "../hooks/useInvoicePreview";

type InvoicePreviewProps = {
  open: boolean;
  onClose: () => void;
  onEdit?: () => void;
  customerName: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  status: string;
  penaltyAmount?: number;
  notes: string;
  sellerDetails: {
    businessName: string;
    contactName: string;
    email: string;
    phone: string;
    gstNumber: string;
    panNumber: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
  customerDetails: {
    customerName: string;
    companyName: string;
    email: string;
    phone: string;
    gstNumber: string;
    panNumber: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
  items: {
    description: string;
    qty: number;
    rate: number;
    gstRate: number;
  }[];
};

export default function InvoicePreview({
  open,
  onClose,
  onEdit,
  customerName,
  invoiceNumber,
  invoiceDate,
  dueDate,
  status,
  penaltyAmount = 0,
  notes,
  sellerDetails,
  customerDetails,
  items,
}: InvoicePreviewProps) {
  const { isDownloading, isPrinting, pdfError, handleDownloadPDF, handlePrint } =
    useInvoicePreview(invoiceNumber);

  if (!open) return null;

  const visibleItems = items.filter(
    (item) => item.description?.trim() || item.qty > 0 || item.rate > 0 || item.gstRate > 0
  );

  const subtotal = visibleItems.reduce((sum, item) => sum + item.qty * item.rate, 0);
  const gst = visibleItems.reduce(
    (sum, item) => sum + item.qty * item.rate * ((item.gstRate ?? 18) / 100),
    0
  );
  const total = subtotal + gst + penaltyAmount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 overflow-auto">
      <div className="flex flex-col items-center">
        {/* ACTION BUTTONS OUTSIDE THE INVOICE TO NOT BE RENDERED IN PDF */}
        <div className="flex gap-4 mb-4 mt-8 flex-wrap justify-center">
          {onEdit && (
            <button
              onClick={onEdit}
              className="bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-600 font-bold"
            >
              Edit Invoice
            </button>
          )}

          <button
            onClick={handlePrint}
            disabled={isPrinting}
            className="bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-600 font-bold disabled:opacity-50"
          >
            {isPrinting ? "Printing…" : "🖨️ Print"}
          </button>

          {isDownloading ? (
            <button
              disabled
              className="bg-blue-600 text-white px-4 py-2 rounded-lg opacity-50 cursor-not-allowed"
            >
              Downloading…
            </button>
          ) : (
            <button
              onClick={handleDownloadPDF}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-bold"
            >
              Download PDF
            </button>
          )}

          <button
            onClick={onClose}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 font-bold"
          >
            Close
          </button>
        </div>

        {pdfError && (
          <div className="mb-4 px-4 py-2 bg-rose-900/50 border border-rose-500/30 text-rose-300 rounded-xl text-sm">
            {pdfError}
          </div>
        )}

        <div
          id="invoice-preview"
          className="bg-white text-black w-[1000px] rounded-sm p-8 font-sans text-base leading-6 mb-8 shadow-2xl"
        >
          {/* HEADER */}
          <div className="flex justify-between items-start border-b border-black pb-4 mb-4">
            <div>
              <h1 className="text-4xl font-bold text-indigo-900">
                {sellerDetails.businessName || "DIGITAL EXPANSION"}
              </h1>

              <div className="bg-teal-600 text-white px-3 py-2 mt-2 font-semibold">
                Manufacturing &amp; Supply of Precision Press Tool &amp; Room Component
              </div>

              <div className="mt-3 leading-6 text-sm">
                <p>{sellerDetails.address}</p>
                <p>
                  {sellerDetails.city}, {sellerDetails.state} {sellerDetails.postalCode}
                </p>
                <p>{sellerDetails.email}</p>
                <p>{sellerDetails.phone}</p>
              </div>
            </div>

            <div className="text-right">
              <img src="/logo.png" alt="logo" className="w-24 ml-auto mb-3" />
              <div className="text-sm">
                <p>Tel : {sellerDetails.phone}</p>
                <p>Email : {sellerDetails.email}</p>
              </div>
            </div>
          </div>

          {/* PAN + TITLE */}
          <div className="grid grid-cols-3 border border-black mb-4 bg-gray-50">
            <div className="p-2 border-r border-black font-bold">
              PAN : {sellerDetails.panNumber}
            </div>
            <div className="p-2 border-r border-black text-center font-bold text-2xl tracking-widest text-gray-800">
              TAX INVOICE
            </div>
            <div className="p-2 text-center font-bold text-gray-600">
              ORIGINAL FOR RECIPIENT
            </div>
          </div>

          {/* CUSTOMER + INVOICE */}
          <div className="grid grid-cols-2 border border-black mb-6">
            <div className="border-r border-black">
              <div className="font-bold text-center border-b border-black p-2 bg-gray-50">
                Customer Detail
              </div>

              <div className="p-3 space-y-2 text-sm">
                <p>
                  <b>M/S :</b> {customerName || customerDetails.customerName || "Customer"}
                </p>
                <p>
                  <b>Address :</b> {customerDetails.address}
                </p>
                <p>
                  <b>City :</b> {customerDetails.city} - {customerDetails.postalCode}
                </p>
                <p>
                  <b>Phone :</b> {customerDetails.phone}
                </p>
                <p>
                  <b>GSTIN :</b> {customerDetails.gstNumber}
                </p>
                <p>
                  <b>State :</b> {customerDetails.state}
                </p>
              </div>
            </div>

            <div>
              <div className="p-3 space-y-2 text-sm h-full flex flex-col justify-center">
                <div className="flex justify-between border-b pb-1">
                  <span className="font-semibold">Invoice No:</span>
                  <span>{invoiceNumber}</span>
                </div>
                <div className="flex justify-between border-b pb-1">
                  <span className="font-semibold">Invoice Date:</span>
                  <span>{invoiceDate}</span>
                </div>
                {status !== "PAID" && dueDate && (
                  <div className="flex justify-between border-b pb-1">
                    <span className="font-semibold">Due Date:</span>
                    <span>{dueDate}</span>
                  </div>
                )}
                <div className="flex justify-between pb-1">
                  <span className="font-semibold">Status:</span>
                  <span className="font-bold">{status}</span>
                </div>
              </div>
            </div>
          </div>

          {/* TABLE */}
          <table className="w-full border-collapse border border-black mb-6 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black p-2 w-12">Sr.</th>
                <th className="border border-black p-2 text-left">Product / Service</th>
                <th className="border border-black p-2 w-16">Qty</th>
                <th className="border border-black p-2 w-24 text-right">Rate</th>
                <th className="border border-black p-2 w-28 text-right">Taxable</th>
                <th className="border border-black p-2 w-20">GST %</th>
                <th className="border border-black p-2 w-24 text-right">GST Amt</th>
                <th className="border border-black p-2 w-32 text-right">Total</th>
              </tr>
            </thead>

            <tbody>
              {visibleItems.map((item, index) => {
                const taxableAmount = item.qty * item.rate;
                const gstAmount = taxableAmount * ((item.gstRate ?? 18) / 100);
                const rowTotalAmount = taxableAmount + gstAmount;

                return (
                  <tr key={index} className="align-top">
                    <td className="border border-black p-2 text-center">{index + 1}</td>
                    <td className="border border-black p-2">{item.description}</td>
                    <td className="border border-black p-2 text-center">{item.qty}</td>
                    <td className="border border-black p-2 text-right">₹{item.rate.toFixed(2)}</td>
                    <td className="border border-black p-2 text-right">₹{taxableAmount.toFixed(2)}</td>
                    <td className="border border-black p-2 text-center">{item.gstRate ?? 18}%</td>
                    <td className="border border-black p-2 text-right">₹{gstAmount.toFixed(2)}</td>
                    <td className="border border-black p-2 text-right font-semibold">₹{rowTotalAmount.toFixed(2)}</td>
                  </tr>
                );
              })}
              <tr className="h-32">
                {Array.from({ length: 8 }).map((_, i) => (
                  <td key={i} className="border border-black border-t-0" />
                ))}
              </tr>
            </tbody>
          </table>

          {/* TOTALS AND BANK */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="border border-black">
              <h3 className="font-bold p-2 bg-gray-50 border-b border-black">Bank Details</h3>
              <div className="p-3 text-sm space-y-1">
                <p><b>Bank Name:</b> ICICI Bank</p>
                <p><b>Branch:</b> Surat</p>
                <p><b>Account Number:</b> XXXXXXXX</p>
                <p><b>IFSC Code:</b> XXXXXXXX</p>
              </div>
            </div>

            <div className="border border-black">
              <div className="p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Taxable Amount</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total GST</span>
                  <span>₹{gst.toFixed(2)}</span>
                </div>
                {penaltyAmount > 0 && (
                  <div className="flex justify-between text-red-600">
                    <span>Overdue Penalty</span>
                    <span>₹{penaltyAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between mt-3 pt-3 border-t border-black font-bold text-lg">
                  <span>Grand Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Amount in words */}
          <div className="border border-black p-3 text-sm mb-6 bg-gray-50">
            <b>Total In Words:</b> Rupees {total.toFixed(2)} Only
          </div>

          {notes && (
            <div className="border border-black p-3 text-sm mb-6">
              <b>Notes:</b> {notes}
            </div>
          )}

          {/* TERMS & SIGNATURE */}
          <div className="grid grid-cols-2 gap-6 items-end">
            <div className="border border-black p-3 text-xs">
              <h3 className="font-bold mb-1">Terms and Conditions</h3>
              <ul className="list-disc pl-4 space-y-1">
                <li>Goods once sold will not be taken back.</li>
                <li>Interest @ 18% p.a. will be charged if payment is not made within the stipulated time.</li>
                <li>Subject to local jurisdiction.</li>
              </ul>
            </div>

            <div className="text-center mt-12">
              <p className="font-bold border-t border-black pt-2 w-48 ml-auto">Authorised Signatory</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}