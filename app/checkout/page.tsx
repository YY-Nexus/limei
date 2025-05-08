"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { LayoutWrapper } from "../layout-wrapper"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import { useOrder } from "@/contexts/order-context"
import { AuthModal } from "@/components/auth/auth-modal"
import { ArrowLeft, CreditCard, Smartphone, Building, AlertTriangle, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

export default function CheckoutPage() {
  const { user } = useAuth()
  const { items, totalPrice, clearCart } = useCart()
  const { addOrder } = useOrder()
  const { toast } = useToast()
  const router = useRouter()

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "alipay",
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
    notes: "",
  })

  // 如果购物车为空，重定向到商城页面
  useEffect(() => {
    if (items.length === 0 && !isComplete) {
      router.push("/shop")
    }
  }, [items, router, isComplete])

  // 如果用户已登录，预填充表单数据
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.username || prev.name,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
        address: user.address || prev.address,
        city: user.city || prev.city,
        zipCode: user.zipCode || prev.zipCode,
      }))
    }
  }, [user])

  // 处理表单变更
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // 处理支付方式变更
  const handlePaymentMethodChange = (value: string) => {
    setFormData((prev) => ({ ...prev, paymentMethod: value }))
  }

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (step === 1) {
      // 验证收货信息
      if (
        !formData.name ||
        !formData.email ||
        !formData.phone ||
        !formData.address ||
        !formData.city ||
        !formData.zipCode
      ) {
        toast({
          title: "请填写所有必填字段",
          description: "请确保填写了所有收货信息",
          variant: "destructive",
        })
        return
      }
      setStep(2)
      return
    }

    if (step === 2) {
      // 验证支付信息
      if (formData.paymentMethod === "creditcard") {
        if (!formData.cardNumber || !formData.cardHolder || !formData.expiryDate || !formData.cvv) {
          toast({
            title: "请填写所有支付信息",
            description: "请确保填写了所有信用卡信息",
            variant: "destructive",
          })
          return
        }
      }

      // 模拟支付处理
      setIsProcessing(true)
      try {
        await new Promise((resolve) => setTimeout(resolve, 2000))

        // 创建订单
        const orderId = `ORD-${Date.now()}`
        const orderDate = new Date().toISOString()

        addOrder({
          id: orderId,
          date: orderDate,
          items: [...items],
          totalAmount: totalPrice,
          status: "processing",
          shippingAddress: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
          paymentMethod: formData.paymentMethod,
        })

        // 清空购物车
        clearCart()

        // 显示成功信息
        setIsComplete(true)

        toast({
          title: "订单提交成功",
          description: `订单号: ${orderId}`,
        })
      } catch (error) {
        toast({
          title: "支付处理失败",
          description: "请稍后再试或尝试其他支付方式",
          variant: "destructive",
        })
      } finally {
        setIsProcessing(false)
      }
    }
  }

  // 如果用户未登录，显示登录提示
  if (!user && !isAuthModalOpen) {
    return (
      <LayoutWrapper>
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white pt-20">
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-md mx-auto bg-slate-800/50 rounded-lg p-6 text-center">
              <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold mb-4">请先登录</h1>
              <p className="text-gray-300 mb-6">您需要登录才能继续结账流程</p>
              <Button className="bg-pink-500 hover:bg-pink-600" onClick={() => setIsAuthModalOpen(true)}>
                登录 / 注册
              </Button>
            </div>
          </div>
        </div>
        <AuthModal open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen} />
      </LayoutWrapper>
    )
  }

  // 订单完成页面
  if (isComplete) {
    return (
      <LayoutWrapper>
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white pt-20">
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-md mx-auto bg-slate-800/50 rounded-lg p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </motion.div>
              <h1 className="text-2xl font-bold mb-4">订单提交成功！</h1>
              <p className="text-gray-300 mb-6">
                感谢您的购买！我们已收到您的订单，并将尽快处理。您可以在个人中心查看订单状态。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  className="border-pink-500/30"
                  onClick={() => router.push("/account?tab=orders")}
                >
                  查看我的订单
                </Button>
                <Button className="bg-pink-500 hover:bg-pink-600" onClick={() => router.push("/shop")}>
                  继续购物
                </Button>
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    )
  }

  return (
    <LayoutWrapper>
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white pt-20">
        <div className="container mx-auto px-4 py-12">
          <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 结账表单 */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800/50 rounded-lg p-6">
                <h1 className="text-2xl font-bold mb-6">结账</h1>

                {/* 步骤指示器 */}
                <div className="flex items-center mb-8">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 1 ? "bg-pink-500" : "bg-slate-700"}`}
                  >
                    1
                  </div>
                  <div className={`flex-1 h-1 mx-2 ${step >= 2 ? "bg-pink-500" : "bg-slate-700"}`}></div>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 2 ? "bg-pink-500" : "bg-slate-700"}`}
                  >
                    2
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* 步骤1：收货信息 */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h2 className="text-xl font-semibold mb-4">收货信息</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">姓名 *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="bg-slate-700 border-slate-600"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">电子邮箱 *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="bg-slate-700 border-slate-600"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">电话 *</Label>
                          <Input
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="bg-slate-700 border-slate-600"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="address">详细地址 *</Label>
                          <Input
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="bg-slate-700 border-slate-600"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="city">城市 *</Label>
                          <Input
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="bg-slate-700 border-slate-600"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="zipCode">邮政编码 *</Label>
                          <Input
                            id="zipCode"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleChange}
                            className="bg-slate-700 border-slate-600"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2 mb-6">
                        <Label htmlFor="notes">订单备注（可选）</Label>
                        <Textarea
                          id="notes"
                          name="notes"
                          value={formData.notes}
                          onChange={handleChange}
                          className="bg-slate-700 border-slate-600 min-h-[100px]"
                          placeholder="如有特殊要求，请在此说明"
                        />
                      </div>
                      <Button type="submit" className="w-full bg-pink-500 hover:bg-pink-600">
                        继续到支付
                      </Button>
                    </motion.div>
                  )}

                  {/* 步骤2：支付信息 */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h2 className="text-xl font-semibold mb-4">支付方式</h2>
                      <RadioGroup
                        value={formData.paymentMethod}
                        onValueChange={handlePaymentMethodChange}
                        className="mb-6"
                      >
                        <div className="flex items-center space-x-2 mb-4">
                          <RadioGroupItem value="alipay" id="alipay" />
                          <Label htmlFor="alipay" className="flex items-center cursor-pointer">
                            <Smartphone className="mr-2 h-4 w-4 text-blue-400" />
                            支付宝
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 mb-4">
                          <RadioGroupItem value="wechat" id="wechat" />
                          <Label htmlFor="wechat" className="flex items-center cursor-pointer">
                            <Smartphone className="mr-2 h-4 w-4 text-green-400" />
                            微信支付
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 mb-4">
                          <RadioGroupItem value="creditcard" id="creditcard" />
                          <Label htmlFor="creditcard" className="flex items-center cursor-pointer">
                            <CreditCard className="mr-2 h-4 w-4 text-gray-400" />
                            信用卡
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="bankTransfer" id="bankTransfer" />
                          <Label htmlFor="bankTransfer" className="flex items-center cursor-pointer">
                            <Building className="mr-2 h-4 w-4 text-gray-400" />
                            银行转账
                          </Label>
                        </div>
                      </RadioGroup>

                      {/* 信用卡表单 */}
                      {formData.paymentMethod === "creditcard" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                          className="space-y-4 mb-6 bg-slate-700/50 p-4 rounded-lg"
                        >
                          <div className="space-y-2">
                            <Label htmlFor="cardNumber">卡号</Label>
                            <Input
                              id="cardNumber"
                              name="cardNumber"
                              value={formData.cardNumber}
                              onChange={handleChange}
                              className="bg-slate-700 border-slate-600"
                              placeholder="1234 5678 9012 3456"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cardHolder">持卡人姓名</Label>
                            <Input
                              id="cardHolder"
                              name="cardHolder"
                              value={formData.cardHolder}
                              onChange={handleChange}
                              className="bg-slate-700 border-slate-600"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="expiryDate">有效期</Label>
                              <Input
                                id="expiryDate"
                                name="expiryDate"
                                value={formData.expiryDate}
                                onChange={handleChange}
                                className="bg-slate-700 border-slate-600"
                                placeholder="MM/YY"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="cvv">CVV</Label>
                              <Input
                                id="cvv"
                                name="cvv"
                                value={formData.cvv}
                                onChange={handleChange}
                                className="bg-slate-700 border-slate-600"
                                placeholder="123"
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      <div className="flex justify-between mt-6">
                        <Button
                          type="button"
                          variant="outline"
                          className="border-pink-500/30"
                          onClick={() => setStep(1)}
                          disabled={isProcessing}
                        >
                          返回
                        </Button>
                        <Button
                          type="submit"
                          className={cn(
                            "bg-pink-500 hover:bg-pink-600",
                            isProcessing && "opacity-70 cursor-not-allowed",
                          )}
                          disabled={isProcessing}
                        >
                          {isProcessing ? "处理中..." : "提交订单"}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </form>
              </div>
            </div>

            {/* 订单摘要 */}
            <div className="lg:col-span-1">
              <div className="bg-slate-800/50 rounded-lg p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-4">订单摘要</h2>
                <div className="space-y-4 max-h-[300px] overflow-y-auto mb-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 bg-slate-700 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={item.imageUrl || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-white">{item.name}</h3>
                        <div className="text-sm text-gray-400">
                          数量: {item.quantity} × ¥{item.price.toFixed(2)}
                        </div>
                      </div>
                      <div className="font-medium text-pink-400">¥{(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
                <Separator className="bg-slate-700 my-4" />
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">小计</span>
                    <span className="font-medium">¥{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">运费</span>
                    <span className="font-medium">¥0.00</span>
                  </div>
                  <Separator className="bg-slate-700 my-2" />
                  <div className="flex justify-between text-lg">
                    <span className="font-medium">总计</span>
                    <span className="font-bold text-pink-400">¥{totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
