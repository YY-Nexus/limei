"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Theme = "light" | "dark" | "system"

interface PreferencesContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  highContrast: boolean
  setHighContrast: (enabled: boolean) => void
  reducedMotion: boolean
}

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined)

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("system")
  const [highContrast, setHighContrast] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  // 检测用户系统偏好
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setReducedMotion(prefersReducedMotion)

    // 从本地存储加载偏好设置
    const savedTheme = localStorage.getItem("theme") as Theme | null
    if (savedTheme) {
      setTheme(savedTheme)
    }

    const savedHighContrast = localStorage.getItem("highContrast")
    if (savedHighContrast) {
      setHighContrast(savedHighContrast === "true")
    }
  }, [])

  // 保存偏好设置到本地存储
  useEffect(() => {
    localStorage.setItem("theme", theme)
    localStorage.setItem("highContrast", highContrast.toString())
  }, [theme, highContrast])

  return (
    <PreferencesContext.Provider
      value={{
        theme,
        setTheme,
        highContrast,
        setHighContrast,
        reducedMotion,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  const context = useContext(PreferencesContext)
  if (context === undefined) {
    throw new Error("usePreferences must be used within a PreferencesProvider")
  }
  return context
}
