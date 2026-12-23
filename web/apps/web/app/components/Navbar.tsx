"use client"

import Link from "next/link"
import { useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { LogOut, Menu, TrainFront, X } from "lucide-react"
import { authClient } from "../lib/auth"

const navigation = [
  { label: "Home", href: "/", current: true },
  { label: "Train Schedules", href: "/trains" },
  { label: "My Bookings", href: "/bookings" },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [signOutError, setSignOutError] = useState("")
  const router = useRouter()
  const pathname = usePathname()
  const { data: session, isPending: isSessionPending } = authClient.useSession()

  async function handleSignOut() {
    setIsSigningOut(true)
    setSignOutError("")

    try {
      const { error } = await authClient.signOut()
      if (error) {
        setSignOutError("Could not sign out. Please try again.")
        return
      }

      setMenuOpen(false)
      router.refresh()
    } catch {
      setSignOutError("Could not sign out. Please try again.")
    } finally {
      setIsSigningOut(false)
    }
  }

  const user = session?.user
  const displayName = user?.name || user?.email || "Passenger"

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link aria-label="Railway home" className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            <TrainFront size={22} strokeWidth={2.15} />
          </span>
          <span className="brand-name">Railway<span>Express</span></span>
        </Link>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav aria-label="Main navigation" className={`main-nav${menuOpen ? " is-open" : ""}`}>
          <div className="nav-links">
            {navigation.map((item) => (
              <Link
                aria-current={item.current ? "page" : undefined}
                className={item.current ? "nav-link active" : "nav-link"}
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {user && (
              <Link
                aria-current={pathname.startsWith("/dashboard") ? "page" : undefined}
                className={pathname.startsWith("/dashboard") ? "nav-link active" : "nav-link"}
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>
            )}
          </div>
          {user ? (
            <div className="auth-links signed-in-actions">
              <Link
                aria-label={`Open dashboard for ${displayName}`}
                className="user-dashboard-link"
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
              >
                <ProfileAvatar image={user.image} name={displayName} />
                <span className="user-dashboard-copy">
                  <strong>{displayName}</strong>
                  <small>Dashboard</small>
                </span>
              </Link>
              <button
                className="sign-out-button"
                disabled={isSigningOut}
                onClick={handleSignOut}
                type="button"
              >
                <LogOut aria-hidden="true" size={16} />
                {isSigningOut ? "Signing out…" : "Sign out"}
              </button>
              {signOutError && <span className="sign-out-error" role="alert">{signOutError}</span>}
            </div>
          ) : isSessionPending ? (
            <div aria-busy="true" aria-label="Checking sign-in status" className="auth-links session-placeholder">
              <span className="session-placeholder-dot" />
            </div>
          ) : (
            <div className="auth-links">
              <Link className="login-link" href="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link className="register-link" href="/register" onClick={() => setMenuOpen(false)}>Register</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

function ProfileAvatar({ image, name }: { image?: string | null; name: string }) {
  const [imageFailed, setImageFailed] = useState(false)
  const source = image && !imageFailed ? image : "/avatar-placeholder.svg"

  return (
    <span className="profile-avatar">
      <img
        alt=""
        aria-hidden="true"
        decoding="async"
        onError={() => setImageFailed(true)}
        src={source}
        title={`${name} profile picture`}
      />
    </span>
  )
}
