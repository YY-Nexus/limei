import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const button3dVariants = cva(
  "relative inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-pink-400 to-pink-600 text-white shadow-[0_6px_0_0_#be185d] hover:shadow-[0_4px_0_0_#be185d] active:shadow-[0_2px_0_0_#be185d] active:translate-y-2 transition-all duration-150",
        secondary:
          "bg-gradient-to-r from-slate-700 to-slate-800 text-white shadow-[0_6px_0_0_#0f172a] hover:shadow-[0_4px_0_0_#0f172a] active:shadow-[0_2px_0_0_#0f172a] active:translate-y-2 transition-all duration-150",
        outline:
          "border border-pink-400 bg-transparent text-pink-400 shadow-[0_6px_0_0_#f472b6] hover:shadow-[0_4px_0_0_#f472b6] active:shadow-[0_2px_0_0_#f472b6] active:translate-y-2 transition-all duration-150",
        ghost:
          "bg-transparent text-pink-400 hover:bg-pink-400/10 shadow-[0_6px_0_0_transparent] hover:shadow-[0_4px_0_0_transparent] active:shadow-[0_2px_0_0_transparent] active:translate-y-2 transition-all duration-150",
      },
      size: {
        default: "h-12 px-4 py-2",
        sm: "h-10 rounded-md px-3 py-1",
        lg: "h-14 rounded-md px-8 py-3",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface Button3dProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button3dVariants> {}

const Button3d = React.forwardRef<HTMLButtonElement, Button3dProps>(({ className, variant, size, ...props }, ref) => {
  return <button className={cn(button3dVariants({ variant, size, className }))} ref={ref} {...props} />
})
Button3d.displayName = "Button3d"

export { Button3d, button3dVariants }
