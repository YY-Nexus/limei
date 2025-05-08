"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useOrder } from "@/contexts/order-context"
import { useToast } from "@/hooks/use-toast"
import { Package, AlertTriangle, ExternalLink } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function OrdersSection() {
  const { orders, cancelOrder } = useOrder()
  const { toast } = useToast()
  const router = useRouter()
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)

  // 获取订单状态标签
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-500">待处理</Badge>
      case "processing":
        return <Badge className="bg-blue-500">处理中</Badge>
      case "shipped":
        return <Badge className="bg-indigo-500">已发货</Badge>
      case "delivered":
        return <Badge className="bg-green-500">已送达</Badge>
      case "cancelled":
        return <Badge className="bg-red-500">已取消</Badge>
      default:
        return <Badge className="bg-gray-500">未知</Badge>
    }
  }

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  // 处理取消订单
  const handleCancelOrder = () => {
    if (!selectedOrderId) return

    const success = cancelOrder(selectedOrderId)

    if (success) {
      toast({
        title: "订单已取消",
        description: "您的订单已成功取消",
      })
    } else {
      toast({
        title: "无法取消订单",
        description: "只有待处理或处理中的订单可以取消",
        variant: "destructive",
      })
    }

    setCancelDialogOpen(false)
    setSelectedOrderId(null)
  }

  // 打开取消订单对话框
  const openCancelDialog = (orderId: string) => {
    setSelectedOrderId(orderId)
    setCancelDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">我的订单</h2>
          <Button variant="outline" className="border-pink-500/30" onClick={() => router.push("/shop")}>
            继续购物
          </Button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">您还没有订单</h3>
            <p className="text-gray-400 mb-6">开始购物，探索我们的文化产品</p>
            <Button className="bg-pink-500 hover:bg-pink-600" onClick={() => router.push("/shop")}>
              浏览商城
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Accordion type="single" collapsible className="w-full">
              {orders.map((order, index) => (
                <AccordionItem key={order.id} value={order.id} className="border-slate-700">
                  <AccordionTrigger className="hover:bg-slate-700/30 px-4 rounded-lg">
                    <div className="flex flex-col md:flex-row md:items-center justify-between w-full text-left">
                      <div className="flex flex-col">
                        <span className="font-medium">订单号: {order.id}</span>
                        <span className="text-sm text-gray-400">{formatDate(order.date)}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 md:mt-0">
                        <span className="text-pink-400 font-medium">¥{order.totalAmount.toFixed(2)}</span>
                        {getStatusBadge(order.status)}
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    <div className="space-y-4">
                      <div className="bg-slate-700/30 rounded-lg p-4">
                        <h4 className="font-medium mb-2">订单详情</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-400">支付方式：</span>
                            <span>
                              {order.paymentMethod === "alipay"
                                ? "支付宝"
                                : order.paymentMethod === "wechat"
                                  ? "微信支付"
                                  : order.paymentMethod === "creditcard"
                                    ? "信用卡"
                                    : "银行转账"}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-400">收货地址：</span>
                            <span>{order.shippingAddress}</span>
                          </div>
                          {order.trackingNumber && (
                            <div>
                              <span className="text-gray-400">物流单号：</span>
                              <span>{order.trackingNumber}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-2">商品列表</h4>
                        <div className="space-y-3 max-h-[300px] overflow-y-auto">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex gap-3 bg-slate-700/30 p-3 rounded-lg">
                              <div className="w-16 h-16 bg-slate-700 rounded overflow-hidden">
                                <img
                                  src={item.imageUrl || "/placeholder.svg"}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <h5 className="font-medium">{item.name}</h5>
                                <div className="text-sm text-gray-400">
                                  {item.category} · 数量: {item.quantity}
                                </div>
                              </div>
                              <div className="font-medium text-pink-400">¥{item.price.toFixed(2)}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-slate-700">
                        <div className="text-sm">
                          <span className="text-gray-400">总计：</span>
                          <span className="font-bold text-pink-400">¥{order.totalAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex gap-2">
                          {(order.status === "pending" || order.status === "processing") && (
                            <Button
                              variant="outline"
                              className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                              onClick={() => openCancelDialog(order.id)}
                            >
                              取消订单
                            </Button>
                          )}
                          {order.status === "shipped" && order.trackingNumber && (
                            <Button variant="outline" className="border-pink-500/30">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              查看物流
                            </Button>
                          )}
                          <Button variant="outline" className="border-pink-500/30" onClick={() => router.push(`/shop`)}>
                            再次购买
                          </Button>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </div>

      {/* 取消订单确认对话框 */}
      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent className="bg-slate-800 border-pink-500/30 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              确认取消订单
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              取消订单后将无法恢复，您确定要取消此订单吗？
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" className="border-pink-500/30" onClick={() => setCancelDialogOpen(false)}>
              返回
            </Button>
            <Button variant="destructive" className="bg-red-500 hover:bg-red-600" onClick={handleCancelOrder}>
              确认取消
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
