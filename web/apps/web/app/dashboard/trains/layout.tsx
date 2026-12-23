import type { ReactNode } from "react"
import { requireDashboardRole } from "../../lib/dashboard-auth"

export default async function TrainManagementLayout({ children }: { children: ReactNode }) {
  await requireDashboardRole(["OPERATOR", "ADMIN"])
  return children
}
