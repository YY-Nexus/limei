"use client"

import { type ReactNode, useEffect, useState } from "react"
import { NavigationBar } from "@/components/navigation-bar"
import { Footer } from "@/components/footer"
import { LoadingScreen } from "@/components/loading-screen"

interface LayoutWrapperProps {
  children: ReactNode
  showLoading?: boolean
  showNavigation?: boolean
  showFooter?: boolean
}

export function LayoutWrapper({
  children,
  showLoading = false,
  showNavigation = true,
  showFooter = true,
}: LayoutWrapperProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <>
      {showLoading && <LoadingScreen />}
      {showNavigation && <NavigationBar />}
      {children}
      {showFooter && <Footer />}
    </>
  )
}
