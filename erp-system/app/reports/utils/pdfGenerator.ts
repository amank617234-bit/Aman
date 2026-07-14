import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { ReportStats } from "../types";

export const generateReport = (stats: ReportStats) => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("ERP BUSINESS REPORT", 14, 20);

  doc.setFontSize(11);
  doc.text(`Generated On: ${new Date().toLocaleString()}`, 14, 30);

  autoTable(doc, {
    startY: 40,
    head: [["Metric", "Value"]],
    body: [
      ["Revenue", `₹${stats.revenue.toLocaleString()}`],
      ["Expenses", `₹${stats.expenses.toLocaleString()}`],
      ["Profit", `₹${stats.profit.toLocaleString()}`],
      ["Invoices", stats.invoices.toString()],
      ["Customers", stats.customers.toString()],
      ["Inventory Items", stats.inventory.toString()],
    ],
  });

  doc.save(`ERP_Report_${Date.now()}.pdf`);
};
