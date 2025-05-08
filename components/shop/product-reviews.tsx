"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, ThumbsUp, ThumbsDown, Flag, MessageSquare, ImageIcon, Send } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import {
  getProductReviews,
  addReview,
  markReviewHelpful,
  canUserReviewProduct,
  getRatingDistribution,
  getProductAverageRating,
  type EnhancedReview,
  addReviewReply,
} from "@/lib/review-service"
import { recordUserAction, UserActionType } from "@/lib/recommendation-service"

interface ReviewProps {
  productId: string
  productName?: string
}

export function ProductReviews({ productId, productName }: ReviewProps) {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false)
  const [reviewText, setReviewText] = useState("")
  const [replyText, setReplyText] = useState("")
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [rating, setRating] = useState(5)
  const [reviews, setReviews] = useState<EnhancedReview[]>([])
  const [sortBy, setSortBy] = useState("newest")
  const [filterBy, setFilterBy] = useState("all")
  const [reviewImages, setReviewImages] = useState<string[]>([])
  const [canReview, setCanReview] = useState(false)
  const [ratingDistribution, setRatingDistribution] = useState<Record<number, number>>({})
  const [averageRating, setAverageRating] = useState(0)

  // 加载评论数据
  useEffect(() => {
    try {
      const fetchedReviews = getProductReviews(productId)
      setReviews(fetchedReviews)

      // 获取评分分布
      setRatingDistribution(getRatingDistribution(productId))

      // 获取平均评分
      setAverageRating(getProductAverageRating(productId))

      // 检查用户是否可以评论
      if (user) {
        setCanReview(canUserReviewProduct(user.id, productId))
      }
    } catch (error) {
      console.error("加载评论数据时出错:", error)
      setReviews([])
      setRatingDistribution({})
      setAverageRating(0)
    }
  }, [productId, user])

  // 提交评论
  const handleSubmitReview = () => {
    if (!user) {
      toast({
        title: "请先登录",
        description: "您需要登录后才能发表评论",
        variant: "destructive",
      })
      return
    }

    if (!reviewText.trim()) return

    try {
      const newReview = addReview(productId, {
        userId: user.id,
        userName: user.name || "用户",
        userAvatar: user.avatar || "/diverse-avatars.png",
        rating,
        date: new Date().toISOString(),
        content: reviewText,
        isVerifiedPurchase: true,
        purchaseDate: new Date().toISOString(),
        orderNumber: `ORD${Date.now()}`,
        images: reviewImages.length > 0 ? reviewImages : undefined,
      })

      setReviews([newReview, ...reviews])
      setReviewText("")
      setRating(5)
      setReviewImages([])
      setIsReviewDialogOpen(false)
      setCanReview(false)

      // 记录用户评论行为
      recordUserAction({
        userId: user.id,
        productId,
        type: UserActionType.REVIEW,
      })

      toast({
        title: "评论已提交",
        description: "您的评论已提交，感谢您的反馈！",
      })
    } catch (error) {
      console.error("提交评论时出错:", error)
      toast({
        title: "评论提交失败",
        description: "提交评论时出现错误，请稍后再试",
        variant: "destructive",
      })
    }
  }

  // 提交回复
  const handleSubmitReply = () => {
    if (!user || !replyingTo || !replyText.trim()) return

    try {
      const reply = addReviewReply(productId, replyingTo, {
        userId: user.id,
        userName: user.name || "用户",
        userAvatar: user.avatar || "/diverse-avatars.png",
        isAdmin: user.role === "admin",
        content: replyText,
      })

      if (reply) {
        // 更新本地评论数据
        setReviews(
          reviews.map((review) => {
            if (review.id === replyingTo) {
              return {
                ...review,
                replies: [...(review.replies || []), reply],
              }
            }
            return review
          }),
        )

        setReplyText("")
        setReplyingTo(null)

        toast({
          title: "回复已提交",
          description: "您的回复已成功提交",
        })
      }
    } catch (error) {
      console.error("提交回复时出错:", error)
      toast({
        title: "回复提交失败",
        description: "提交回复时出现错误，请稍后再试",
        variant: "destructive",
      })
    }
  }

  // 标记评论有用/无用
  const handleReviewFeedback = (reviewId: string, isHelpful: boolean) => {
    if (!user) {
      toast({
        title: "请先登录",
        description: "您需要登录后才能对评论进行反馈",
        variant: "destructive",
      })
      return
    }

    try {
      const success = markReviewHelpful(productId, reviewId, isHelpful)

      if (success) {
        // 更新本地评论数据
        setReviews(
          reviews.map((review) => {
            if (review.id === reviewId) {
              return {
                ...review,
                helpful: isHelpful ? review.helpful + 1 : review.helpful,
                notHelpful: !isHelpful ? review.notHelpful + 1 : review.notHelpful,
              }
            }
            return review
          }),
        )

        toast({
          title: "感谢您的反馈",
          description: `您已将此评论标记为${isHelpful ? "有用" : "无用"}`,
        })
      }
    } catch (error) {
      console.error("标记评论反馈时出错:", error)
      toast({
        title: "操作失败",
        description: "提交反馈时出现错误，请稍后再试",
        variant: "destructive",
      })
    }
  }

  // 添加图片到评论
  const handleAddImage = () => {
    // 在实际应用中，这里会有图片上传逻辑
    // 这里简化为添加占位图
    setReviewImages([...reviewImages, "/placeholder.svg?height=200&width=200"])
  }

  // 移除图片
  const handleRemoveImage = (index: number) => {
    setReviewImages(reviewImages.filter((_, i) => i !== index))
  }

  // 排序评论
  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    } else if (sortBy === "oldest") {
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    } else if (sortBy === "highest") {
      return b.rating - a.rating
    } else if (sortBy === "lowest") {
      return a.rating - b.rating
    } else if (sortBy === "mostHelpful") {
      return b.helpful - a.helpful
    }
    return 0
  })

  // 筛选评论
  const filteredReviews = sortedReviews.filter((review) => {
    if (filterBy === "all") return true
    if (filterBy === "withImages") return review.images && review.images.length > 0
    if (filterBy === "verified") return review.isVerifiedPurchase
    if (filterBy === "5star") return review.rating === 5
    if (filterBy === "4star") return review.rating === 4
    if (filterBy === "3star") return review.rating === 3
    if (filterBy === "2star") return review.rating === 2
    if (filterBy === "1star") return review.rating === 1
    return true
  })

  // 计算总评论数
  const totalReviews = reviews.length

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/30 rounded-lg p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h3 className="text-xl font-bold mb-2">用户评价</h3>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${star <= averageRating ? "text-yellow-400 fill-yellow-400" : "text-gray-400"}`}
                  />
                ))}
              </div>
              <span className="text-lg font-medium">{averageRating.toFixed(1)}</span>
              <span className="text-gray-400">({totalReviews} 条评价)</span>
            </div>
          </div>
          <div className="mt-4 md:mt-0 flex flex-wrap gap-4">
            <select
              className="bg-slate-700 border border-slate-600 rounded-md px-3 py-1 text-white"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">最新</option>
              <option value="oldest">最早</option>
              <option value="highest">评分最高</option>
              <option value="lowest">评分最低</option>
              <option value="mostHelpful">最有帮助</option>
            </select>
            <select
              className="bg-slate-700 border border-slate-600 rounded-md px-3 py-1 text-white"
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
            >
              <option value="all">全部评价</option>
              <option value="withImages">带图片</option>
              <option value="verified">已购买</option>
              <option value="5star">5星</option>
              <option value="4star">4星</option>
              <option value="3star">3星</option>
              <option value="2star">2星</option>
              <option value="1star">1星</option>
            </select>
            <Button
              className="bg-pink-500 hover:bg-pink-600"
              onClick={() => setIsReviewDialogOpen(true)}
              disabled={!user || !canReview}
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              写评价
            </Button>
          </div>
        </div>

        {/* 评分分布 */}
        <div className="mb-8 bg-slate-800/50 p-4 rounded-lg">
          <h4 className="font-medium mb-3">评分分布</h4>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = ratingDistribution[star] || 0
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0

              return (
                <div key={star} className="flex items-center gap-2">
                  <div className="flex items-center w-16">
                    <span className="text-sm">{star}</span>
                    <Star className="h-4 w-4 ml-1 text-yellow-400 fill-yellow-400" />
                  </div>
                  <Progress value={percentage} className="h-2 flex-1" />
                  <div className="w-16 text-right text-sm text-gray-400">
                    {count} ({percentage.toFixed(0)}%)
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <Tabs defaultValue="all" className="mb-6">
          <TabsList className="bg-slate-700">
            <TabsTrigger value="all">全部评价</TabsTrigger>
            <TabsTrigger value="positive">好评</TabsTrigger>
            <TabsTrigger value="negative">差评</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <div className="space-y-6 mt-4">
              {filteredReviews.length > 0 ? (
                filteredReviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="border-b border-slate-700 pb-6 last:border-0"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <Avatar>
                          <AvatarImage src={review.userAvatar || "/placeholder.svg"} alt={review.userName} />
                          <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-white">{review.userName}</div>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`h-3 w-3 ${
                                    star <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs text-gray-400">
                              {new Date(review.date).toLocaleDateString("zh-CN")}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {review.isVerifiedPurchase && (
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">已购买</span>
                        )}
                        {review.orderNumber && (
                          <span className="text-xs text-gray-400">订单: {review.orderNumber}</span>
                        )}
                      </div>
                    </div>
                    <p className="mt-3 text-gray-300">{review.content}</p>

                    {/* 评论图片 */}
                    {review.images && review.images.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {review.images.map((image, i) => (
                          <div key={i} className="relative group">
                            <img
                              src={image || "/placeholder.svg"}
                              alt={`评论图片 ${i + 1}`}
                              className="w-16 h-16 object-cover rounded-md cursor-pointer"
                              onClick={() => {
                                // 在实际应用中，这里可以打开图片预览
                                console.log("查看大图:", image)
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex gap-4 mt-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-400 hover:text-white"
                        onClick={() => handleReviewFeedback(review.id, true)}
                      >
                        <ThumbsUp className="mr-1 h-4 w-4" />
                        有用 ({review.helpful})
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-400 hover:text-white"
                        onClick={() => handleReviewFeedback(review.id, false)}
                      >
                        <ThumbsDown className="mr-1 h-4 w-4" />
                        无用 ({review.notHelpful})
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-400 hover:text-white"
                        onClick={() => setReplyingTo(review.id)}
                      >
                        <MessageSquare className="mr-1 h-4 w-4" />
                        回复
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                        <Flag className="mr-1 h-4 w-4" />
                        举报
                      </Button>
                    </div>

                    {/* 回复区域 */}
                    {replyingTo === review.id && (
                      <div className="mt-3 bg-slate-700/50 p-3 rounded-md">
                        <Textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="写下您的回复..."
                          className="bg-slate-700 border-slate-600 mb-2"
                        />
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setReplyingTo(null)
                              setReplyText("")
                            }}
                          >
                            取消
                          </Button>
                          <Button
                            size="sm"
                            className="bg-pink-500 hover:bg-pink-600"
                            onClick={handleSubmitReply}
                            disabled={!replyText.trim()}
                          >
                            <Send className="mr-1 h-3 w-3" />
                            提交回复
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* 显示回复 */}
                    {review.replies && review.replies.length > 0 && (
                      <div className="mt-3 pl-10 space-y-3">
                        {review.replies.map((reply) => (
                          <div key={reply.id} className="bg-slate-700/30 p-3 rounded-md">
                            <div className="flex items-start gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={reply.userAvatar || "/placeholder.svg"} alt={reply.userName} />
                                <AvatarFallback>{reply.userName.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm">{reply.userName}</span>
                                  {reply.isAdmin && (
                                    <span className="text-xs bg-pink-500/20 text-pink-400 px-1.5 py-0.5 rounded">
                                      官方
                                    </span>
                                  )}
                                  <span className="text-xs text-gray-400">
                                    {new Date(reply.date).toLocaleDateString("zh-CN")}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-300 mt-1">{reply.content}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                  <p className="text-gray-400">暂无评价</p>
                  {user && canReview && (
                    <Button
                      variant="outline"
                      className="mt-4 border-pink-500/30"
                      onClick={() => setIsReviewDialogOpen(true)}
                    >
                      写第一条评价
                    </Button>
                  )}
                </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="positive">
            <div className="space-y-6 mt-4">
              {filteredReviews.filter((review) => review.rating >= 4).length > 0 ? (
                filteredReviews
                  .filter((review) => review.rating >= 4)
                  .map((review, index) => (
                    // 这里重复上面的评论卡片代码，但只显示好评（4-5星）
                    <div key={review.id} className="border-b border-slate-700 pb-6 last:border-0">
                      {/* 评论内容 */}
                      <div className="flex justify-between items-start">
                        <div className="flex gap-3">
                          <Avatar>
                            <AvatarImage src={review.userAvatar || "/placeholder.svg"} alt={review.userName} />
                            <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-white">{review.userName}</div>
                            <div className="flex items-center gap-2">
                              <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`h-3 w-3 ${
                                      star <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-xs text-gray-400">
                                {new Date(review.date).toLocaleDateString("zh-CN")}
                              </span>
                            </div>
                          </div>
                        </div>
                        {review.isVerifiedPurchase && (
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">已购买</span>
                        )}
                      </div>
                      <p className="mt-3 text-gray-300">{review.content}</p>
                      {/* 其他评论内容 */}
                    </div>
                  ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-400">暂无好评</p>
                </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="negative">
            <div className="space-y-6 mt-4">
              {filteredReviews.filter((review) => review.rating <= 3).length > 0 ? (
                filteredReviews
                  .filter((review) => review.rating <= 3)
                  .map((review, index) => (
                    // 这里重复上面的评论卡片代码，但只显示差评（1-3星）
                    <div key={review.id} className="border-b border-slate-700 pb-6 last:border-0">
                      {/* 评论内容 */}
                      <div className="flex justify-between items-start">
                        <div className="flex gap-3">
                          <Avatar>
                            <AvatarImage src={review.userAvatar || "/placeholder.svg"} alt={review.userName} />
                            <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-white">{review.userName}</div>
                            <div className="flex items-center gap-2">
                              <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`h-3 w-3 ${
                                      star <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-xs text-gray-400">
                                {new Date(review.date).toLocaleDateString("zh-CN")}
                              </span>
                            </div>
                          </div>
                        </div>
                        {review.isVerifiedPurchase && (
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">已购买</span>
                        )}
                      </div>
                      <p className="mt-3 text-gray-300">{review.content}</p>
                      {/* 其他评论内容 */}
                    </div>
                  ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-400">暂无差评</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* 写评价对话框 */}
      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent className="bg-slate-800 border-pink-500/30 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>写评价</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="flex flex-col items-center gap-2">
              <div className="text-sm text-gray-300 mb-1">{productName ? `为 ${productName} 评分` : "您的评分"}</div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-8 w-8 cursor-pointer ${
                      star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
                    }`}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="review" className="text-sm font-medium text-gray-300">
                您的评价
              </label>
              <Textarea
                id="review"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="分享您对这个产品的看法..."
                className="bg-slate-700 border-slate-600 min-h-[150px]"
              />
            </div>

            {/* 图片上传区域 */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">添加图片（可选）</label>
              <div className="flex flex-wrap gap-2">
                {reviewImages.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`上传图片 ${index + 1}`}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <button
                      className="absolute top-1 right-1 bg-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleRemoveImage(index)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </div>
                ))}

                {reviewImages.length < 5 && (
                  <button
                    className="w-20 h-20 border-2 border-dashed border-slate-600 rounded-md flex items-center justify-center text-slate-400 hover:text-white hover:border-pink-500 transition-colors"
                    onClick={handleAddImage}
                  >
                    <ImageIcon className="h-6 w-6" />
                  </button>
                )}
              </div>
              <p className="text-xs text-gray-400">最多上传5张图片，每张不超过5MB</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" className="border-pink-500/30" onClick={() => setIsReviewDialogOpen(false)}>
              取消
            </Button>
            <Button
              className="bg-pink-500 hover:bg-pink-600"
              onClick={handleSubmitReview}
              disabled={!reviewText.trim()}
            >
              提交评价
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
