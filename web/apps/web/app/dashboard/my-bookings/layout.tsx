import type { ReactNode } from "react"
import { requireDashboardRole } from "../../lib/dashboard-auth"

export default async function PassengerBookingsLayout({ children }: { children: ReactNode }) {
  await requireDashboardRole(["PASSENGER"])
  return children
}
