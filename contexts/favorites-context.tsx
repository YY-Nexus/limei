"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface FavoriteItem {
  id: string
  type: "element" | "image"
  title: string
  description?: string
  imageSrc?: string
  timestamp: number
}

interface FavoritesContextType {
  favorites: FavoriteItem[]
  addFavorite: (item: Omit<FavoriteItem, "timestamp">) => void
  removeFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export const useFavorites = () => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}

interface FavoritesProviderProps {
  children: ReactNode
}

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({ children }) => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])

  // 从本地存储加载收藏
  useEffect(() => {
    const storedFavorites = localStorage.getItem("cultural-favorites")
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites))
      } catch (error) {
        console.error("Failed to parse favorites from localStorage:", error)
      }
    }
  }, [])

  // 保存收藏到本地存储
  useEffect(() => {
    localStorage.setItem("cultural-favorites", JSON.stringify(favorites))
  }, [favorites])

  const addFavorite = (item: Omit<FavoriteItem, "timestamp">) => {
    setFavorites((prev) => {
      // 检查是否已存在
      if (prev.some((fav) => fav.id === item.id)) {
        return prev
      }
      return [...prev, { ...item, timestamp: Date.now() }]
    })
  }

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id))
  }

  const isFavorite = (id: string) => {
    return favorites.some((item) => item.id === id)
  }

  const clearFavorites = () => {
    setFavorites([])
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}
