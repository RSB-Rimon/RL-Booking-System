import Link from "next/link"
import { Plus } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { TrainList } from "../../components/dashboard/TrainList"

export default function TrainManagementPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#1769AA]">Train operations</p>
          <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-tight text-[#101C2C] sm:text-3xl">Train services</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Create and organize the dated train services you manage.</p>
        </div>
        <Button
          className="h-11 justify-center gap-2 rounded-lg bg-[#1769AA] px-4 text-sm font-semibold text-white hover:bg-[#12598f]"
          render={<Link href="/dashboard/trains/new" />}
        >
          <Plus aria-hidden="true" size={17} />
          New train
        </Button>
      </div>

      <TrainList />
    </div>
  )
}
