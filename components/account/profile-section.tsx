"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Mail, Phone, MapPin, Calendar, Upload } from "lucide-react"

export function ProfileSection() {
  const { user, updateProfile } = useAuth()
  const { toast } = useToast()
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: user?.city || "",
    zipCode: user?.zipCode || "",
    bio: user?.bio || "",
  })

  // 处理表单变更
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const result = await updateProfile(formData)

      if (result.success) {
        toast({
          title: "个人资料已更新",
          description: "您的个人资料已成功更新",
        })
        setIsEditing(false)
      } else {
        toast({
          title: "更新失败",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "更新失败",
        description: "发生错误，请稍后再试",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (!user) return null

  return (
    <div className="space-y-6">
      {/* 个人资料卡片 */}
      <div className="bg-slate-800/50 rounded-lg p-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="flex flex-col items-center">
            <div className="relative">
              <Avatar className="w-24 h-24 border-4 border-slate-700">
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
                <AvatarFallback className="text-2xl">{user.username.charAt(0)}</AvatarFallback>
              </Avatar>
              {isEditing && (
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white">
                  <Upload className="h-4 w-4" />
                </button>
              )}
            </div>
            {!isEditing && (
              <Button variant="outline" className="mt-4 border-pink-500/30" onClick={() => setIsEditing(true)}>
                编辑资料
              </Button>
            )}
          </div>

          <div className="flex-1">
            {!isEditing ? (
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">{user.username}</h2>
                  <p className="text-gray-400">{user.role === "admin" ? "管理员" : "会员"}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Mail className="h-4 w-4 text-pink-400" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Phone className="h-4 w-4 text-pink-400" />
                    <span>{user.phone || "未设置"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <MapPin className="h-4 w-4 text-pink-400" />
                    <span>
                      {user.address && user.city && user.zipCode
                        ? `${user.address}, ${user.city}, ${user.zipCode}`
                        : "未设置"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Calendar className="h-4 w-4 text-pink-400" />
                    <span>注册于 {formatDate(user.createdAt)}</span>
                  </div>
                </div>

                {user.bio && (
                  <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-400 mb-2">个人简介</h3>
                    <p className="text-gray-300">{user.bio}</p>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">用户名</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="pl-10 bg-slate-700 border-slate-600"
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">电子邮箱</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="pl-10 bg-slate-700 border-slate-600"
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">电话</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="pl-10 bg-slate-700 border-slate-600"
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">详细地址</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="pl-10 bg-slate-700 border-slate-600"
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">城市</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="bg-slate-700 border-slate-600"
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">邮政编码</Label>
                    <Input
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      className="bg-slate-700 border-slate-600"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">个人简介</Label>
                  <Textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    className="bg-slate-700 border-slate-600 min-h-[100px]"
                    placeholder="介绍一下自己..."
                    disabled={isLoading}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="border-pink-500/30"
                    onClick={() => setIsEditing(false)}
                    disabled={isLoading}
                  >
                    取消
                  </Button>
                  <Button type="submit" className="bg-pink-500 hover:bg-pink-600" disabled={isLoading}>
                    {isLoading ? "保存中..." : "保存更改"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* 账户安全卡片 */}
      <div className="bg-slate-800/50 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">账户安全</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-slate-700/30 rounded-lg">
            <div>
              <h3 className="font-medium">修改密码</h3>
              <p className="text-sm text-gray-400">定期更改密码可以提高账户安全性</p>
            </div>
            <Button variant="outline" className="border-pink-500/30">
              修改密码
            </Button>
          </div>
          <div className="flex justify-between items-center p-4 bg-slate-700/30 rounded-lg">
            <div>
              <h3 className="font-medium">两步验证</h3>
              <p className="text-sm text-gray-400">添加额外的安全层，保护您的账户</p>
            </div>
            <Button variant="outline" className="border-pink-500/30">
              设置
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
