import Link from "next/link"
import { ArrowRight, UsersRound } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-medium text-[#249B70]">Operations workspace</p>
      <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-tight text-[#101C2C]">Welcome to your dashboard</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
        Manage railway operations from one place. User and role management is available to review now; the remaining workspace pages can be added as their workflows are built.
      </p>
      <Link className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1769AA] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#12598f]" href="/dashboard/users">
        <UsersRound aria-hidden="true" size={17} />
        Open users &amp; roles
        <ArrowRight aria-hidden="true" size={16} />
      </Link>
    </div>
  )
}
