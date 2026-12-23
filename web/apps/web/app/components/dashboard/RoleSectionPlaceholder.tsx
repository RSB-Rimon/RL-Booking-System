export function RoleSectionPlaceholder({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold text-[#1769AA]">Dashboard workspace</p>
      <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-tight text-[#101C2C]">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
      <p className="mt-6 rounded-xl bg-[#F2F6FA] p-4 text-sm text-slate-600">This section is reserved for its next implementation step.</p>
    </div>
  )
}
