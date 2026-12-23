import { headers } from "next/headers"
import { redirect } from "next/navigation"

export type UserRole = "PASSENGER" | "OPERATOR" | "ADMIN"

type DashboardSession = {
  user: {
    id: string
    name: string
    email: string
    role: UserRole
  }
}

const userRoles: UserRole[] = ["PASSENGER", "OPERATOR", "ADMIN"]

export async function getDashboardSession(): Promise<DashboardSession | null> {
  const apiOrigin = process.env.API_URL?.replace(/\/+$/, "")
    ?? (process.env.NODE_ENV === "development" ? "http://localhost:5000" : null)

  if (!apiOrigin) return null

  const requestHeaders = await headers()
  let response: Response

  try {
    response = await fetch(`${apiOrigin}/api/auth/get-session`, {
      headers: { cookie: requestHeaders.get("cookie") ?? "" },
      cache: "no-store",
    })
  } catch {
    return null
  }

  if (!response.ok) return null

  const result: unknown = await response.json().catch(() => null)
  if (!result || typeof result !== "object" || !("user" in result)) return null

  const user = result.user
  if (!user || typeof user !== "object" || !("role" in user)) return null
  const role = user.role
  if (typeof role !== "string" || !userRoles.includes(role as UserRole)) return null
  if (!("id" in user) || typeof user.id !== "string") return null

  return {
    user: {
      id: user.id,
      name: "name" in user && typeof user.name === "string" ? user.name : "",
      email: "email" in user && typeof user.email === "string" ? user.email : "",
      role: role as UserRole,
    },
  }
}

export async function requireDashboardRole(allowedRoles: UserRole[]) {
  const session = await getDashboardSession()
  if (!session) redirect("/login")
  if (!allowedRoles.includes(session.user.role)) redirect("/dashboard")
  return session
}
