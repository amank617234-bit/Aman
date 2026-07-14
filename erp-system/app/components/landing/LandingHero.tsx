import Link from "next/link";

export default function LandingHero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-slate-900 text-white py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to Your ERP System
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Streamline your business operations with comprehensive management tools for inventory, invoicing, customers, and reporting.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/dashboard" className="px-6 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition">
            Go to Dashboard
          </Link>
          <Link href="/login" className="px-6 py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition border border-blue-500">
            Login Account
          </Link>
        </div>
      </div>
    </section>
  );
}
