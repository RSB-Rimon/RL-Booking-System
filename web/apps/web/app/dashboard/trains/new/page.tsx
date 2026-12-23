import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { TrainForm } from "../../../components/dashboard/TrainForm"

export default function NewTrainPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link className="inline-flex min-h-8 items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-[#101C2C]" href="/dashboard/trains">
          <ArrowLeft aria-hidden="true" size={16} />
          Train services
        </Link>
        <p className="mt-4 text-sm font-semibold text-[#1769AA]">Train operations</p>
        <h2 className="mt-1 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-tight text-[#101C2C] sm:text-3xl">Create a train</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Enter the service details, route, timetable, and passenger fare.</p>
      </div>
      <TrainForm />
    </div>
  )
}
