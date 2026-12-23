"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight, CalendarDays, Check, Clock3, MapPin, Route, Save, TrainFront } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"

type TrainDraft = {
  name: string
  number: string
  origin: string
  destination: string
  departureDate: string
  arrivalDate: string
  departureTime: string
  arrivalTime: string
  fare: string
}

const emptyDraft: TrainDraft = {
  name: "",
  number: "",
  origin: "",
  destination: "",
  departureDate: "",
  arrivalDate: "",
  departureTime: "",
  arrivalTime: "",
  fare: "",
}

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return <label className="mb-2 block text-sm font-semibold text-[#26394B]" htmlFor={htmlFor}>{children}</label>
}

export function TrainForm() {
  const [draft, setDraft] = useState(emptyDraft)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState("")
  const [saveError, setSaveError] = useState("")

  function updateDraft(field: keyof TrainDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
    setSaveMessage("")
    setSaveError("")
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaveMessage("")
    setSaveError("")

    const fare = Number(draft.fare)
    const amountMinor = Math.round(fare * 100)
    if (!Number.isSafeInteger(amountMinor) || amountMinor < 0) {
      setSaveError("Enter a valid fare amount in BDT.")
      return
    }

    setIsSaving(true)
    try {
      const response = await fetch("/api/v1/trains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draft.name,
          number: draft.number,
          origin: draft.origin,
          destination: draft.destination,
          departureDate: draft.departureDate,
          arrivalDate: draft.arrivalDate,
          departureTime: draft.departureTime,
          arrivalTime: draft.arrivalTime,
          fare: { amountMinor, currency: "BDT" },
        }),
      })
      const result = await response.json().catch(() => null) as { name?: string; error?: { message?: string } } | null

      if (!response.ok) {
        setSaveError(result?.error?.message ?? "The train could not be saved. Please try again.")
        return
      }

      setSaveMessage(`${result?.name ?? draft.name} was added to the train catalog.`)
    } catch {
      setSaveError("Could not reach the train service. Check your connection and try again.")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-8">
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_45px_rgba(16,28,44,0.05)]">
        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6">
          <div className="flex items-center gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#1769AA]/10 text-[#1769AA]"><TrainFront aria-hidden="true" size={21} /></span>
            <div>
              <h2 className="font-[family-name:var(--font-manrope)] text-lg font-bold tracking-tight text-[#101C2C]">Train details</h2>
              <p className="mt-0.5 text-sm text-slate-500">Add the route and timetable for this service.</p>
            </div>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D8E8F2] bg-[#F4F9FC] px-3 py-1.5 text-xs font-semibold text-[#1769AA]"><span className="size-1.5 rounded-full bg-[#35B8C5]" />New service</span>
        </div>

        <form className="px-5 py-6 sm:px-7 sm:py-7" onSubmit={handleSave}>
          <fieldset className="min-w-0">
            <legend className="mb-4 text-sm font-bold text-[#101C2C]">Service identity</legend>
            <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_180px]">
              <div>
                <FieldLabel htmlFor="train-name">Train name</FieldLabel>
                <Input autoComplete="off" id="train-name" maxLength={100} onChange={(event) => updateDraft("name", event.target.value)} placeholder="e.g. Dhaka Express" required value={draft.name} />
              </div>
              <div>
                <FieldLabel htmlFor="train-number">Train number</FieldLabel>
                <Input autoComplete="off" id="train-number" maxLength={30} onChange={(event) => updateDraft("number", event.target.value)} placeholder="e.g. EX-101" required value={draft.number} />
              </div>
            </div>
          </fieldset>

          <div aria-hidden="true" className="my-7 h-px bg-slate-100" />

          <fieldset className="min-w-0">
            <legend className="mb-4 text-sm font-bold text-[#101C2C]">Route and timetable</legend>
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="train-origin">Origin station</FieldLabel>
                <div className="relative">
                  <MapPin aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <Input autoComplete="off" className="pl-10" id="train-origin" maxLength={100} onChange={(event) => updateDraft("origin", event.target.value)} placeholder="e.g. Dhaka" required value={draft.origin} />
                </div>
              </div>
              <div>
                <FieldLabel htmlFor="train-destination">Destination station</FieldLabel>
                <div className="relative">
                  <MapPin aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#249B70]" size={17} />
                  <Input autoComplete="off" className="pl-10" id="train-destination" maxLength={100} onChange={(event) => updateDraft("destination", event.target.value)} placeholder="e.g. Chattogram" required value={draft.destination} />
                </div>
              </div>
              <div>
                <FieldLabel htmlFor="train-departure-date">Departure date</FieldLabel>
                <div className="relative">
                  <CalendarDays aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <Input className="pl-10" id="train-departure-date" onChange={(event) => updateDraft("departureDate", event.target.value)} required type="date" value={draft.departureDate} />
                </div>
              </div>
              <div>
                <FieldLabel htmlFor="train-arrival-date">Arrival date</FieldLabel>
                <div className="relative">
                  <CalendarDays aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <Input className="pl-10" id="train-arrival-date" onChange={(event) => updateDraft("arrivalDate", event.target.value)} required type="date" value={draft.arrivalDate} />
                </div>
              </div>
              <div>
                <FieldLabel htmlFor="train-departure">Departure time</FieldLabel>
                <div className="relative">
                  <Clock3 aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <Input autoComplete="off" className="pl-10" id="train-departure" inputMode="numeric" maxLength={5} onChange={(event) => updateDraft("departureTime", event.target.value)} pattern="^([01][0-9]|2[0-3]):[0-5][0-9]$" placeholder="HH:MM" required title="Enter time in 24-hour HH:MM format" type="text" value={draft.departureTime} />
                </div>
              </div>
              <div>
                <FieldLabel htmlFor="train-arrival">Arrival time</FieldLabel>
                <div className="relative">
                  <Clock3 aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <Input autoComplete="off" className="pl-10" id="train-arrival" inputMode="numeric" maxLength={5} onChange={(event) => updateDraft("arrivalTime", event.target.value)} pattern="^([01][0-9]|2[0-3]):[0-5][0-9]$" placeholder="HH:MM" required title="Enter time in 24-hour HH:MM format" type="text" value={draft.arrivalTime} />
                </div>
              </div>
            </div>
          </fieldset>

          <div aria-hidden="true" className="my-7 h-px bg-slate-100" />

          <div className="grid items-end gap-5 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="train-fare">Fare per passenger</FieldLabel>
              <div className="relative">
                <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">৳</span>
                <Input className="pl-9 pr-14" id="train-fare" min="0" onChange={(event) => updateDraft("fare", event.target.value)} placeholder="0.00" required step="0.01" type="number" value={draft.fare} />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">BDT</span>
              </div>
            </div>
            <div className="flex min-h-11 items-center gap-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-600">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#249B70]/10 text-[#249B70]"><Check aria-hidden="true" size={14} strokeWidth={2.5} /></span>
              <span>Capacity is fixed at <strong className="font-semibold text-[#101C2C]">100 seats</strong></span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <Button className="h-11 justify-center gap-2 rounded-lg bg-[#1769AA] px-5 text-sm font-semibold text-white hover:bg-[#12598f]" disabled={isSaving} type="submit">
              <Save aria-hidden="true" size={17} />
              {isSaving ? "Saving train…" : "Save train"}
            </Button>
            {saveMessage && <p aria-live="polite" className="text-sm font-medium text-[#167653]">{saveMessage}</p>}
            {saveError && <p aria-live="polite" className="text-sm font-medium text-red-700">{saveError}</p>}
          </div>
        </form>
      </section>

      <aside className="relative overflow-hidden rounded-2xl bg-[#101C2C] p-5 text-white sm:p-6">
        <div aria-hidden="true" className="absolute -right-12 -top-12 size-40 rounded-full border border-[#35B8C5]/15" />
        <div aria-hidden="true" className="absolute -right-5 -top-5 size-28 rounded-full border border-[#35B8C5]/15" />
        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8EDCE1]"><Route aria-hidden="true" size={15} />Route preview</div>
          <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-xl font-bold tracking-tight">Plan the journey</h3>
          <p className="mt-1 text-sm leading-6 text-[#C2CED8]">Check the station order and timings before this service is added.</p>

          <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex min-h-24 items-stretch gap-3">
              <div aria-hidden="true" className="flex w-4 shrink-0 flex-col items-center">
                <span className="mt-1 size-3 rounded-full border-2 border-[#35B8C5] bg-[#101C2C]" />
                <span className="my-1 w-px flex-1 bg-gradient-to-b from-[#35B8C5] to-[#249B70]" />
                <span className="mb-1 size-3 rounded-full bg-[#249B70] ring-4 ring-[#249B70]/15" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#9BAEBD]">DEPARTURE</p>
                  <p className="mt-1 truncate text-sm font-semibold text-white">{draft.origin || "Origin station"}</p>
                  <p className="mt-0.5 text-xs text-[#9BAEBD]">{draft.departureDate || "Select departure date"}</p>
                  <p className="mt-0.5 text-xs text-[#9BAEBD]">{draft.departureTime || "--:--"}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#9BAEBD]">ARRIVAL</p>
                  <p className="mt-1 truncate text-sm font-semibold text-white">{draft.destination || "Destination station"}</p>
                  <p className="mt-0.5 text-xs text-[#9BAEBD]">{draft.arrivalDate || "Select arrival date"}</p>
                  <p className="mt-0.5 text-xs text-[#9BAEBD]">{draft.arrivalTime || "--:--"}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
            <span className="text-[#C2CED8]">Service</span>
            <span className="max-w-[150px] truncate font-semibold text-white">{draft.name || "Train name"}{draft.number ? ` · ${draft.number}` : ""}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-[#C2CED8]">Fare</span>
            <span className="font-semibold text-white">{draft.fare ? `৳${draft.fare} BDT` : "Not set"}</span>
          </div>
          <div className="mt-6 flex items-start gap-2 rounded-lg bg-[#35B8C5]/10 p-3 text-xs leading-5 text-[#B8E9EC]">
            <ArrowRight aria-hidden="true" className="mt-0.5 shrink-0" size={14} />
            The API sets capacity to 100 seats and records the signed-in staff account as creator.
          </div>
        </div>
      </aside>
    </div>
  )
}
