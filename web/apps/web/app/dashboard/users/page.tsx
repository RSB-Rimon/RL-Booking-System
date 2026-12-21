"use client"

import { useState, type FormEvent } from "react"
import { ShieldCheck, UserRoundCog } from "lucide-react"

type Role = "PASSENGER" | "OPERATOR" | "ADMIN"

export default function UserRolesPage() {
  const [userId, setUserId] = useState("")
  const [role, setRole] = useState<Role>("PASSENGER")
  const [notice, setNotice] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("Preview only: no role was changed. Role updates will be enabled with the server-side admin endpoint.")
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-[#1769AA]">Administration</p>
        <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-tight text-[#101C2C]">Users &amp; roles</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Choose a user and the role to assign. Available roles follow the approved access model.</p>
      </div>

      <form className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" onSubmit={handleSubmit}>
        <div className="mb-6 flex items-start gap-3 border-b border-slate-100 pb-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#1769AA]/10 text-[#1769AA]"><UserRoundCog aria-hidden="true" size={20} /></span>
          <div>
            <h3 className="font-semibold text-[#101C2C]">Assign a role</h3>
            <p className="mt-1 text-sm text-slate-500">Enter the target account ID and choose its role.</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            User ID
            <input autoComplete="off" className="mt-2 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#101C2C] outline-none transition focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15" onChange={(event) => { setUserId(event.target.value); setNotice("") }} placeholder="Paste the account ID" required value={userId} />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Role
            <select className="mt-2 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#101C2C] outline-none transition focus:border-[#1769AA] focus:ring-2 focus:ring-[#1769AA]/15" onChange={(event) => { setRole(event.target.value as Role); setNotice("") }} value={role}>
              <option value="PASSENGER">Passenger</option>
              <option value="OPERATOR">Operator</option>
              <option value="ADMIN">Admin</option>
            </select>
          </label>
        </div>

        <div className="mt-5 rounded-xl bg-[#F2F6FA] p-4 text-sm leading-6 text-slate-600">
          <div className="flex gap-2 font-semibold text-[#101C2C]"><ShieldCheck aria-hidden="true" className="mt-0.5 shrink-0 text-[#1769AA]" size={17} />Role changes require server-side admin authorization</div>
          <p className="mt-1 pl-6">This page is currently open for review. The approved admin API is not yet available, so this form does not save changes.</p>
        </div>

        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <button className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#1769AA] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#12598f]" type="submit">Preview role assignment</button>
          {notice && <p aria-live="polite" className="text-sm text-slate-600">{notice}</p>}
        </div>
      </form>
    </div>
  )
}
