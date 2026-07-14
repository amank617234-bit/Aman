import { useState } from "react";
import { downloadInvoicePDFById } from "../utils/invoicePdf";
import { printInvoice } from "../utils/invoicePrint";

export function useInvoicePreview(invoiceNumber: string) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const handleDownloadPDF = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setPdfError(null);
    try {
      await downloadInvoicePDFById(invoiceNumber);
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : "Failed to download PDF"
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    setIsPrinting(true);
    try {
      printInvoice();
    } finally {
      setIsPrinting(false);
    }
  };

  return {
    isDownloading,
    isPrinting,
    pdfError,
    handleDownloadPDF,
    handlePrint,
  };
}
