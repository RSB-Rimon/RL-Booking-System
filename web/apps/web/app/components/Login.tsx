"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { ArrowRight, LockKeyhole, Mail } from "lucide-react"
import { authClient } from "../lib/auth"

export function Login() {
  const router = useRouter()
  const [isPending, setIsPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage("")

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")

    setIsPending(true)

    try {
      const { error } = await authClient.signIn.email({ email, password })
      if (error) {
        setErrorMessage(error.message || "We couldn't log you in. Check your details and try again.")
        return
      }

      router.replace("/dashboard")
      router.refresh()
    } catch {
      setErrorMessage("We couldn't reach the authentication service. Please try again.")
    } finally {
      setIsPending(false)
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-82px)] items-center justify-center bg-[#F2F6FA] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[#DCE6ED] bg-white shadow-[0_22px_60px_rgba(16,28,44,0.08)]">
        <section className="px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-md">
            <p className="text-sm font-semibold text-[#1769AA]">Welcome back</p>
            <h1 className="mt-2 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-[-1.2px] text-[#101C2C]">
              Log in to your account
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#68798A]">
              Access your railway bookings and account details.
            </p>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#26394B]">Email address</span>
                <span className="flex h-12 items-center gap-3 rounded-lg border border-[#D8E2EA] px-3.5 transition-colors focus-within:border-[#1769AA] focus-within:ring-3 focus-within:ring-[#1769AA]/10">
                  <Mail aria-hidden="true" className="shrink-0 text-[#8293A2]" size={18} />
                  <input autoComplete="email" className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[#101C2C] outline-none placeholder:text-[#91A0AD]" name="email" placeholder="you@example.com" required type="email" />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#26394B]">Password</span>
                <span className="flex h-12 items-center gap-3 rounded-lg border border-[#D8E2EA] px-3.5 transition-colors focus-within:border-[#1769AA] focus-within:ring-3 focus-within:ring-[#1769AA]/10">
                  <LockKeyhole aria-hidden="true" className="shrink-0 text-[#8293A2]" size={18} />
                  <input autoComplete="current-password" className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[#101C2C] outline-none placeholder:text-[#91A0AD]" name="password" placeholder="Your password" required type="password" />
                </span>
              </label>

              {errorMessage && (
                <p className="rounded-lg border border-[#F1C9C9] bg-[#FFF6F5] px-3.5 py-3 text-sm leading-5 text-[#9B3434]" role="alert">
                  {errorMessage}
                </p>
              )}

              <button className="group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1769AA] px-5 text-sm font-bold text-white transition-colors hover:bg-[#125B95] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#35B8C5] disabled:cursor-wait disabled:opacity-70" disabled={isPending} type="submit">
                {isPending ? "Logging in…" : "Log in"}
                {!isPending && <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" size={17} />}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#68798A]">
              New to RailwayExpress?{" "}
              <Link className="font-semibold text-[#1769AA] underline-offset-4 hover:underline" href="/register">Create an account</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
