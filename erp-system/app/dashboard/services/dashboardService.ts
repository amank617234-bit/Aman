import { prisma } from "@/lib/db/prisma";

export async function getDashboardStats() {
  const [totalCustomers, totalInvoices, revenue, paidInvoices] = await Promise.all([
    prisma.customer.count(),
    prisma.invoice.count(),
    prisma.invoice.aggregate({
      _sum: {
        total_amount: true,
      },
    }),
    prisma.invoice.count({
      where: {
        status: "PAID" as any,
      },
    })
  ]);

  return [
    {
      title: "Customers",
      value: totalCustomers,
      icon: "👥",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Invoices",
      value: totalInvoices,
      icon: "🧾",
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Revenue",
      value: `₹${revenue._sum.total_amount || 0}`,
      icon: "💰",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Paid",
      value: paidInvoices,
      icon: "✅",
      color: "from-yellow-500 to-orange-500",
    },
  ];
}

export async function getRecentCustomers() {
  return prisma.customer.findMany({
    take: 5,
    orderBy: {
      created_at: "desc",
    },
  });
}

export async function getLatestInvoices() {
  return prisma.invoice.findMany({
    take: 5,
    orderBy: {
      created_at: "desc",
    },
    include: {
      customer: true,
    },
  });
}
