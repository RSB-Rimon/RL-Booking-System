import type { ReactNode } from "react"
import { DashboardNavigation } from "../components/DashboardNavigation"
import { getDashboardSession } from "../lib/dashboard-auth"
import { redirect } from "next/navigation"

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getDashboardSession()
  if (!session) redirect("/login")

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-[#F2F6FA]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#1769AA]">Railway Express</p>
          <h1 className="mt-1 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-tight text-[#101C2C] sm:text-3xl">Dashboard</h1>
        </div>
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
          <DashboardNavigation role={session.user.role} />
          <section className="min-w-0 flex-1">{children}</section>
        </div>
      </div>
    </main>
  )
}
