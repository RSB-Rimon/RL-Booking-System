"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react"
import { authClient } from "../lib/auth"

export function Register() {
  const [isPending, setIsPending] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage("")

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirmPassword") ?? "")

    if (!name) {
      setErrorMessage("Enter your full name.")
      return
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.")
      return
    }

    setIsPending(true)

    try {
      const { error } = await authClient.signUp.email({ name, email, password })

      if (error) {
        setErrorMessage(
          error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL"
            ? "An account with this email already exists. Try logging in."
            : error.message || "We couldn't create your account. Check your details and try again."
        )
        return
      }

      setIsComplete(true)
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
            <p className="text-sm font-semibold text-[#1769AA]">Passenger account</p>
            <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-[-1.2px] text-[#101C2C]">
              Create your account
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#68798A]">
              Sign up to manage your railway bookings in one place.
            </p>

            {isComplete ? (
              <div className="mt-8 rounded-xl border border-[#B9E1D2] bg-[#F0FAF5] p-5" role="status">
                <p className="font-semibold text-[#176B4F]">Your account is ready.</p>
                <p className="mt-1 text-sm leading-6 text-[#4F6D60]">You’re signed in and can start planning your journey.</p>
                <Link className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1769AA] hover:underline" href="/">
                  Go to home <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            ) : (
            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#26394B]">Full name</span>
                <span className="flex h-12 items-center gap-3 rounded-lg border border-[#D8E2EA] px-3.5 transition-colors focus-within:border-[#1769AA] focus-within:ring-3 focus-within:ring-[#1769AA]/10">
                  <UserRound aria-hidden="true" className="shrink-0 text-[#8293A2]" size={18} />
                  <input autoComplete="name" className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[#101C2C] outline-none placeholder:text-[#91A0AD]" name="name" placeholder="Your name" required />
                </span>
              </label>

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
                  <input autoComplete="new-password" className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[#101C2C] outline-none placeholder:text-[#91A0AD]" maxLength={128} minLength={8} name="password" placeholder="Create a password" required type="password" />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#26394B]">Confirm password</span>
                <span className="flex h-12 items-center gap-3 rounded-lg border border-[#D8E2EA] px-3.5 transition-colors focus-within:border-[#1769AA] focus-within:ring-3 focus-within:ring-[#1769AA]/10">
                  <LockKeyhole aria-hidden="true" className="shrink-0 text-[#8293A2]" size={18} />
                  <input autoComplete="new-password" className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-[#101C2C] outline-none placeholder:text-[#91A0AD]" maxLength={128} minLength={8} name="confirmPassword" placeholder="Enter your password again" required type="password" />
                </span>
              </label>

              {errorMessage && (
                <p className="rounded-lg border border-[#F1C9C9] bg-[#FFF6F5] px-3.5 py-3 text-sm leading-5 text-[#9B3434]" role="alert">
                  {errorMessage}
                </p>
              )}

              <button className="group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1769AA] px-5 text-sm font-bold text-white transition-colors hover:bg-[#125B95] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#35B8C5] disabled:cursor-wait disabled:opacity-70" disabled={isPending} type="submit">
                {isPending ? "Creating account…" : "Create account"}
                {!isPending && <ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" size={17} />}
              </button>
            </form>
            )}

            <p className="mt-6 text-center text-sm text-[#68798A]">
              Already have an account?{" "}
              <Link className="font-semibold text-[#1769AA] underline-offset-4 hover:underline" href="/login">Log in</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
