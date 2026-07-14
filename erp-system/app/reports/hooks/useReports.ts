import { useEffect, useState } from "react";
import { ReportStats } from "../types";
import { generateReport as generatePDF } from "../utils/pdfGenerator";

export function useReports() {
  const [stats, setStats] = useState<ReportStats>({
    revenue: 0,
    expenses: 0,
    profit: 0,
    invoices: 0,
    customers: 0,
    inventory: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await fetch("/api/reports");

      if (!response.ok) {
        throw new Error("Failed to fetch reports");
      }

      const data = await response.json();

      setStats({
        revenue: data.revenue || 0,
        expenses: data.expenses || 0,
        profit: data.profit || 0,
        invoices: data.invoices || 0,
        customers: data.customers || 0,
        inventory: data.inventory || 0,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const generateReport = () => {
    generatePDF(stats);
  };

  return {
    stats,
    loading,
    generateReport,
  };
}
