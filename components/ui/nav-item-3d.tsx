"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface NavItem3DProps {
  href: string
  label: string
  isActive: boolean
  icon?: ReactNode
}

export function NavItem3D({ href, label, isActive, icon }: NavItem3DProps) {
  return (
    <Link href={href} className="relative">
      <motion.div
        className={cn(
          "px-4 py-2 rounded-full font-medium relative z-10 transition-all duration-300 flex items-center",
          isActive ? "text-white" : "text-gray-300 hover:text-white",
        )}
        whileHover={{ y: -2 }}
        whileTap={{ y: 0 }}
      >
        {icon && <span className="mr-2">{icon}</span>}
        {label}
        {isActive && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full -z-10 shadow-lg"
            layoutId="navIndicator"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </motion.div>
    </Link>
  )
}
