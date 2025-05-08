"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { CartItem } from "./cart-context"

export interface Order {
  id: string
  date: string
  items: CartItem[]
  totalAmount: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  shippingAddress: string
  paymentMethod: string
  trackingNumber?: string
}

interface OrderContextType {
  orders: Order[]
  addOrder: (order: Order) => void
  updateOrderStatus: (id: string, status: Order["status"]) => void
  cancelOrder: (id: string) => boolean
  getOrderById: (id: string) => Order | undefined
}

const OrderContext = createContext<OrderContextType | undefined>(undefined)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [isClient, setIsClient] = useState(false)

  // 客户端初始化
  useEffect(() => {
    setIsClient(true)
    const savedOrders = localStorage.getItem("orders")
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders))
      } catch (error) {
        console.error("订单数据解析错误:", error)
        localStorage.removeItem("orders")
      }
    }
  }, [])

  // 保存订单到本地存储
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("orders", JSON.stringify(orders))
    }
  }, [orders, isClient])

  // 添加新订单
  const addOrder = (order: Order) => {
    setOrders((prevOrders) => [...prevOrders, order])
  }

  // 更新订单状态
  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders((prevOrders) => prevOrders.map((order) => (order.id === id ? { ...order, status } : order)))
  }

  // 取消订单
  const cancelOrder = (id: string) => {
    const order = orders.find((o) => o.id === id)

    // 只有待处理或处理中的订单可以取消
    if (!order || (order.status !== "pending" && order.status !== "processing")) {
      return false
    }

    updateOrderStatus(id, "cancelled")
    return true
  }

  // 根据ID获取订单
  const getOrderById = (id: string) => {
    return orders.find((order) => order.id === id)
  }

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        cancelOrder,
        getOrderById,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export function useOrder() {
  const context = useContext(OrderContext)
  if (context === undefined) {
    throw new Error("useOrder must be used within an OrderProvider")
  }
  return context
}
