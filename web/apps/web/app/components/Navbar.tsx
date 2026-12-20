"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, TrainFront, X } from "lucide-react"

const navigation = [
  { label: "Home", href: "/", current: true },
  { label: "Train Schedules", href: "/trains" },
  { label: "My Bookings", href: "/bookings" },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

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
          </div>
          <div className="auth-links">
            <Link className="login-link" href="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link className="register-link" href="/register" onClick={() => setMenuOpen(false)}>Register</Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
