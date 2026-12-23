import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(
        "h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#101C2C] shadow-none outline-none transition-[border-color,box-shadow] placeholder:text-slate-400 hover:border-slate-400 focus-visible:border-[#8997A5] focus-visible:ring-2 focus-visible:ring-[#101C2C]/10 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-red-500 aria-invalid:ring-3 aria-invalid:ring-red-500/15",
        className,
      )}
      {...props}
    />
  )
}

export { Input }
