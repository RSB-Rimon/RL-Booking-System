"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, UsersRound } from "lucide-react"

const dashboardLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/users", label: "Users & roles", icon: UsersRound },
]

export function DashboardNavigation() {
  const pathname = usePathname()

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="mb-3 px-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 lg:px-3">Workspace</div>
      <nav aria-label="Dashboard navigation" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
        {dashboardLinks.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors ${active ? "bg-[#1769AA] text-white shadow-sm" : "text-slate-600 hover:bg-white hover:text-[#101C2C]"}`}
              href={href}
              key={href}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.9} />
              {label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
