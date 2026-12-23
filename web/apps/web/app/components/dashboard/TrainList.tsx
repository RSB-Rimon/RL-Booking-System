"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, CalendarDays, Clock3, Eye, Pencil, Plus, TrainFront, Trash2 } from "lucide-react"
import { Button } from "@workspace/ui/components/button"

type Train = {
  id: string
  name: string
  number: string
  origin: string
  destination: string
  departureDate?: string
  arrivalDate?: string
  departureTime?: string
  arrivalTime?: string
  fare: { amountMinor: number; currency: "BDT" }
}

const columns = ["Train", "Route", "Service date", "Departure", "Arrival", "Fare", "Actions"]

export function TrainList() {
  const [trains, setTrains] = useState<Train[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadTrains() {
      setIsLoading(true)
      setLoadError(false)
      try {
        const response = await fetch("/api/v1/trains/managed", { signal: controller.signal })
        const result = await response.json().catch(() => null) as { data?: Train[] } | null
        if (!response.ok || !Array.isArray(result?.data)) throw new Error("Train list request failed")
        setTrains(result.data)
      } catch {
        if (!controller.signal.aborted) setLoadError(true)
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    void loadTrains()
    return () => controller.abort()
  }, [refreshKey])

  const retry = useCallback(() => setRefreshKey((key) => key + 1), [])

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_45px_rgba(16,28,44,0.04)]">
      <div className="flex flex-col gap-1 border-b border-slate-100 px-5 py-4 sm:px-6">
        <h3 className="font-semibold text-[#101C2C]">Train services</h3>
        <p className="text-sm text-slate-500">Train services available to your staff account.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead className="bg-slate-50/80">
            <tr>{columns.map((column) => <th className="px-5 py-3 text-xs font-semibold text-slate-500 sm:px-6" key={column} scope="col">{column}</th>)}</tr>
          </thead>
          <tbody aria-busy={isLoading}>
            {isLoading ? (
              <tr><td className="px-5 py-16 text-center text-sm text-slate-500 sm:px-6" colSpan={columns.length}>Loading train services...</td></tr>
            ) : loadError ? (
              <tr><td className="px-5 py-14 text-center sm:px-6" colSpan={columns.length}>
                <p className="text-sm font-medium text-[#101C2C]">Train services could not be loaded.</p>
                <Button className="mt-4 h-9" onClick={retry} variant="outline" type="button">Try again</Button>
              </td></tr>
            ) : trains.length === 0 ? (
              <tr><td className="px-5 py-14 sm:px-6" colSpan={columns.length}>
                <div className="mx-auto flex max-w-md flex-col items-center text-center">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#1769AA]/10 text-[#1769AA]"><TrainFront aria-hidden="true" size={23} /></span>
                  <h4 className="mt-4 font-[family-name:var(--font-manrope)] text-lg font-bold text-[#101C2C]">No train services found</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">Create a dated service and it will appear in this list.</p>
                  <Button className="mt-5 h-10 gap-2 rounded-lg border-slate-300 px-4 text-sm font-semibold text-[#101C2C] hover:bg-slate-50" render={<Link href="/dashboard/trains/new" />} variant="outline">
                    New train <ArrowUpRight aria-hidden="true" size={15} />
                  </Button>
                </div>
              </td></tr>
            ) : trains.map((train) => (
              <tr className="border-t border-slate-100 text-sm" key={train.id}>
                <td className="px-5 py-4 sm:px-6"><div className="font-semibold text-[#101C2C]">{train.name}</div><div className="mt-0.5 text-xs text-slate-500">{train.number}</div></td>
                <td className="px-5 py-4 text-slate-600 sm:px-6">{train.origin} -&gt; {train.destination}</td>
                <td className="px-5 py-4 text-slate-600 sm:px-6">{train.departureDate ?? "--"}{train.arrivalDate && train.arrivalDate !== train.departureDate ? <span className="block text-xs text-slate-400">Arrives {train.arrivalDate}</span> : null}</td>
                <td className="px-5 py-4 text-slate-600 sm:px-6">{train.departureTime ?? "--"}</td>
                <td className="px-5 py-4 text-slate-600 sm:px-6">{train.arrivalTime ?? "--"}</td>
                <td className="px-5 py-4 font-medium text-[#101C2C] sm:px-6">BDT {(train.fare.amountMinor / 100).toFixed(2)}</td>
                <td className="px-5 py-4 sm:px-6"><div className="flex items-center gap-1">
                  <Button aria-label={`View ${train.name}`} className="text-slate-500" disabled size="icon-sm" title="View details will be added later" variant="ghost"><Eye aria-hidden="true" /></Button>
                  <Button aria-label={`Edit ${train.name}`} className="text-slate-500" disabled size="icon-sm" title="Editing will be added later" variant="ghost"><Pencil aria-hidden="true" /></Button>
                  <Button aria-label={`Delete ${train.name}`} className="text-slate-500" disabled size="icon-sm" title="Deleting will be added later" variant="ghost"><Trash2 aria-hidden="true" /></Button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 px-5 py-3 text-xs text-slate-500 sm:px-6">
        <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" size={14} />Dated services</span>
        <span className="inline-flex items-center gap-1.5"><Clock3 aria-hidden="true" size={14} />Bangladesh time</span>
        {!isLoading && !loadError && trains.length > 0 && <span className="ml-auto inline-flex items-center gap-1.5"><Plus aria-hidden="true" size={14} />{trains.length} service{trains.length === 1 ? "" : "s"}</span>}
      </div>
    </section>
  )
}
