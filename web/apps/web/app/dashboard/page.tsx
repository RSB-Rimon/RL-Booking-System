import Link from "next/link"
import { ArrowRight, ClipboardList, TicketCheck, TrainFront, UsersRound } from "lucide-react"
import { getDashboardSession } from "../lib/dashboard-auth"

const roleActions = {
  PASSENGER: { href: "/dashboard/my-bookings", label: "Open my bookings", icon: TicketCheck, description: "Review your own railway bookings." },
  OPERATOR: { href: "/dashboard/trains", label: "Manage train schedules", icon: TrainFront, description: "Maintain trains and schedules, and review all bookings." },
  ADMIN: { href: "/dashboard/users", label: "Manage users and roles", icon: UsersRound, description: "Manage access roles, train schedules, and booking visibility." },
} as const

export default async function DashboardPage() {
  const session = await getDashboardSession()
  if (!session) return null
  const action = roleActions[session.user.role]
  const ActionIcon = action.icon

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-medium text-[#249B70]">{session.user.role.toLowerCase()} workspace</p>
      <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-tight text-[#101C2C]">Welcome{session.user.name ? `, ${session.user.name}` : ""}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
        {action.description}
      </p>
      <Link className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1769AA] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#12598f]" href={action.href}>
        <ActionIcon aria-hidden="true" size={17} />
        {action.label}
        <ArrowRight aria-hidden="true" size={16} />
      </Link>
      {session.user.role === "ADMIN" && (
        <Link className="ml-0 mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-[#101C2C] transition-colors hover:bg-slate-50 sm:ml-3 sm:mt-7" href="/dashboard/bookings">
          <ClipboardList aria-hidden="true" size={17} />
          View all bookings
        </Link>
      )}
    </div>
  )
}
