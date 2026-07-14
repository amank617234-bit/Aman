export default function LandingFeatures() {
  return (
    <section className="bg-white dark:bg-slate-800 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Why Choose Our ERP?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="space-y-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white">
              Real-time Analytics
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              Get instant insights into your business performance with comprehensive dashboards and reports.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🔒</span>
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white">
              Secure & Reliable
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              Enterprise-grade security ensures your data is protected at all times.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-2xl">⚡</span>
            </div>
            <h4 className="font-semibold text-gray-900 dark:text-white">
              Fast & Efficient
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              Streamline your operations and reduce manual work with automated workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
