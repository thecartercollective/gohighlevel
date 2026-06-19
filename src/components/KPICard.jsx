export default function KPICard({ label, value, subtext, icon: Icon }) {
  return (
    <div className="bg-white border border-black/10 rounded-lg p-4 sm:p-5 shadow-sm flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</span>
        {Icon && <Icon size={18} className="text-brand-aqua" aria-hidden="true" />}
      </div>
      <span className="font-display text-2xl sm:text-3xl font-extrabold text-brand-pink">{value}</span>
      {subtext && <span className="text-xs text-gray-500">{subtext}</span>}
    </div>
  );
}
