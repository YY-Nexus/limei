"use client"

import type { ButtonHTMLAttributes, ReactNode } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ThreeDButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: "primary" | "secondary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  icon?: ReactNode
  iconPosition?: "left" | "right"
}

export function ThreeDButton({
  children,
  className,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  ...props
}: ThreeDButtonProps) {
  const variantStyles = {
    primary: "bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg hover:shadow-pink-500/25",
    secondary: "bg-gradient-to-r from-slate-700 to-slate-800 text-white shadow-lg hover:shadow-slate-700/25",
    outline: "bg-transparent border-2 border-pink-500 text-pink-500 hover:bg-pink-500/10",
    ghost: "bg-transparent text-pink-500 hover:bg-pink-500/10",
  }

  const sizeStyles = {
    sm: "text-xs px-3 py-1.5 rounded-lg",
    md: "text-sm px-4 py-2 rounded-lg",
    lg: "text-base px-6 py-3 rounded-xl",
  }

  return (
    <motion.button
      className={cn(
        "font-medium transition-all duration-300 flex items-center justify-center",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {icon && iconPosition === "left" && <span className="mr-2">{icon}</span>}
      {children}
      {icon && iconPosition === "right" && <span className="ml-2">{icon}</span>}
    </motion.button>
  )
}
