"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

export interface User {
  id: string
  username: string
  email: string
  avatar: string
  role: "user" | "admin"
  createdAt: string
  phone?: string
  address?: string
  city?: string
  zipCode?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>
  register: (username: string, email: string, password: string) => Promise<{ success: boolean; message: string }>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; message: string }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// 模拟用户数据
const MOCK_USERS = [
  {
    id: "user-1",
    username: "张文化",
    email: "zhang@example.com",
    password: "password123",
    avatar: "/diverse-avatars.png",
    role: "user" as const,
    createdAt: "2023-01-15T08:30:00Z",
    phone: "13812345678",
    address: "文化路123号",
    city: "北京",
    zipCode: "100000",
  },
  {
    id: "user-2",
    username: "李艺术",
    email: "li@example.com",
    password: "password123",
    avatar: "/diverse-group-avatars.png",
    role: "user" as const,
    createdAt: "2023-02-20T10:15:00Z",
  },
  {
    id: "admin-1",
    username: "管理员",
    email: "admin@example.com",
    password: "admin123",
    avatar: "/diverse-group-avatars.png",
    role: "admin" as const,
    createdAt: "2022-12-01T00:00:00Z",
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // 初始化 - 检查本地存储中是否有用户会话
  useEffect(() => {
    const checkAuth = () => {
      const storedUser = localStorage.getItem("user")
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser))
        } catch (error) {
          console.error("用户数据解析错误:", error)
          localStorage.removeItem("user")
        }
      }
      setIsLoading(false)
    }

    // 在客户端运行时检查认证状态
    if (typeof window !== "undefined") {
      checkAuth()
    } else {
      setIsLoading(false)
    }
  }, [])

  // 登录功能
  const login = async (email: string, password: string) => {
    // 模拟API请求延迟
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // 在模拟用户中查找匹配的用户
    const foundUser = MOCK_USERS.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      // 创建不包含密码的用户对象
      const { password: _, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword)

      // 保存到本地存储
      localStorage.setItem("user", JSON.stringify(userWithoutPassword))

      return { success: true, message: "登录成功" }
    }

    return { success: false, message: "邮箱或密码不正确" }
  }

  // 注册功能
  const register = async (username: string, email: string, password: string) => {
    // 模拟API请求延迟
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // 检查邮箱是否已被使用
    if (MOCK_USERS.some((u) => u.email === email)) {
      return { success: false, message: "该邮箱已被注册" }
    }

    // 创建新用户
    const newUser: User = {
      id: `user-${Date.now()}`,
      username,
      email,
      avatar: "/diverse-avatars.png", // 默认头像
      role: "user",
      createdAt: new Date().toISOString(),
    }

    // 在实际应用中，这里会将用户保存到数据库
    // 这里我们只是模拟成功注册
    setUser(newUser)

    // 保存到本地存储
    localStorage.setItem("user", JSON.stringify(newUser))

    return { success: true, message: "注册成功" }
  }

  // 登出功能
  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    router.push("/")
  }

  // 更新用户资料
  const updateProfile = async (data: Partial<User>) => {
    // 模拟API请求延迟
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (!user) {
      return { success: false, message: "用户未登录" }
    }

    // 更新用户数据
    const updatedUser = { ...user, ...data }
    setUser(updatedUser)

    // 更新本地存储
    localStorage.setItem("user", JSON.stringify(updatedUser))

    return { success: true, message: "个人资料已更新" }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
