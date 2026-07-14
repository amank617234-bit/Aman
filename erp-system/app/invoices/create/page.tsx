import { Suspense } from "react";
import InvoiceForm from "../components/InvoiceForm";

export default function CreateInvoicePage() {
  return (
    <div className="min-h-screen bg-[#020817] p-10">
      <Suspense fallback={<div className="text-white">Loading invoice form…</div>}>
        <CreateInvoiceContent />
      </Suspense>
    </div>
  );
}

// Separate component so we can read searchParams in a Suspense boundary
function CreateInvoiceContent() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">Invoice</h1>
        <p className="text-slate-400 mt-1 text-sm">
          Fill in the details below to create or update an invoice.
        </p>
      </div>
      <InvoiceForm />
    </>
  );
}