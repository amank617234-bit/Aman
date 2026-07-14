import Link from "next/link";

const modules = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: "📊",
    description: "View business overview and analytics",
  },
  {
    name: "Inventory",
    href: "/inventory",
    icon: "📦",
    description: "Manage products and stock levels",
  },
  {
    name: "Invoices",
    href: "/invoices",
    icon: "📄",
    description: "Create and manage invoices",
  },
  {
    name: "Customers",
    href: "/customers",
    icon: "👥",
    description: "Manage customer information",
  },
  {
    name: "Expenses",
    href: "/expenses",
    icon: "📈",
    description: "Track business expenses",
  },
  {
    name: "Reports",
    href: "/reports",
    icon: "📋",
    description: "Generate and view reports",
  },
];

export default function LandingModules() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Key Modules
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-12">
          Access all your business management tools in one place
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => {
            return (
              <Link
                key={module.name}
                href={module.href}
                className="group p-6 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl group-hover:scale-110 transition-transform inline-block">{module.icon}</span>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Module</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {module.name}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {module.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
