export default function DashboardStats({ stats }: { stats: any[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
      {stats.map((item) => (
        <div
          key={item.title}
          className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-md p-6"
        >
          <div
            className={`absolute top-0 right-0 h-32 w-32 bg-gradient-to-br ${item.color} opacity-20 blur-3xl`}
          />

          <div className="relative">
            <div className="text-3xl mb-3">
              {item.icon}
            </div>

            <h3 className="text-slate-400 text-sm">
              {item.title}
            </h3>

            <p className="text-4xl font-bold mt-2">
              {item.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
