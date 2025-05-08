import type React from "react"
import "./globals.css"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { PreferencesProvider } from "@/contexts/preferences-context"
import { CartProvider } from "@/contexts/cart-context"
import { AuthProvider } from "@/contexts/auth-context"
import { OrderProvider } from "@/contexts/order-context"
import { WishlistProvider } from "@/contexts/wishlist-context"
import { FavoritesProvider } from "@/contexts/favorites-context"

const inter = Inter({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "河洛文明 · 木子木每",
  description: "传承华夏文明，融合智能科技",
  keywords: ["河洛文明", "木子木每", "中国文化", "智能科技", "文化传承"],
  authors: [{ name: "河洛智联" }],
  creator: "河洛智联",
    generator: 'v0.dev'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0f172a",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&display=swap" rel="stylesheet" />
        <link rel="preconnect" href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com" />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <AuthProvider>
            <FavoritesProvider>
              <CartProvider>
                <WishlistProvider>
                  <OrderProvider>
                    <PreferencesProvider>{children}</PreferencesProvider>
                  </OrderProvider>
                </WishlistProvider>
              </CartProvider>
            </FavoritesProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
