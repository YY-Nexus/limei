import { getAllProducts } from "./shop-data"

// 评论类型
export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  date: string
  content: string
  helpful: number
  notHelpful: number
  isVerifiedPurchase: boolean
  purchaseDate?: string
  orderNumber?: string
  images?: string[]
  replies?: ReviewReply[]
}

// 评论回复类型
export interface ReviewReply {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  isAdmin?: boolean
  date: string
  content: string
}

// 增强评论类型（包含回复）
export type EnhancedReview = Review

// 模拟评论数据存储
const reviewsData: Record<string, Review[]> = {}

// 模拟用户评论历史
const userReviewHistory: Record<string, string[]> = {}

// 模拟评论有用性记录
const reviewHelpfulnessRecord: Record<string, Record<string, boolean>> = {}

// 获取商品评论
export function getProductReviews(productId: string): Review[] {
  return reviewsData[productId] || []
}

// 添加评论
export function addReview(
  productId: string,
  review: Omit<Review, "id" | "helpful" | "notHelpful" | "replies">,
): Review {
  if (!reviewsData[productId]) {
    reviewsData[productId] = []
  }

  const newReview: Review = {
    id: `review-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    helpful: 0,
    notHelpful: 0,
    replies: [],
    ...review,
  }

  reviewsData[productId].unshift(newReview)

  // 记录用户评论历史
  if (!userReviewHistory[review.userId]) {
    userReviewHistory[review.userId] = []
  }
  userReviewHistory[review.userId].push(productId)

  return newReview
}

// 添加评论回复
export function addReviewReply(
  productId: string,
  reviewId: string,
  reply: Omit<ReviewReply, "id" | "date">,
): ReviewReply | null {
  const reviews = reviewsData[productId]
  if (!reviews) return null

  const reviewIndex = reviews.findIndex((r) => r.id === reviewId)
  if (reviewIndex === -1) return null

  const newReply: ReviewReply = {
    id: `reply-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    date: new Date().toISOString(),
    ...reply,
  }

  if (!reviews[reviewIndex].replies) {
    reviews[reviewIndex].replies = []
  }

  reviews[reviewIndex].replies!.push(newReply)
  return newReply
}

// 标记评论有用/无用
export function markReviewHelpful(productId: string, reviewId: string, isHelpful: boolean): boolean {
  const reviews = reviewsData[productId]
  if (!reviews) return false

  const reviewIndex = reviews.findIndex((r) => r.id === reviewId)
  if (reviewIndex === -1) return false

  // 更新评论有用/无用计数
  if (isHelpful) {
    reviews[reviewIndex].helpful += 1
  } else {
    reviews[reviewIndex].notHelpful += 1
  }

  return true
}

// 检查用户是否可以评论商品
export function canUserReviewProduct(userId: string, productId: string): boolean {
  // 在实际应用中，这里会检查用户是否已购买该商品
  // 这里简化为检查用户是否已经评论过该商品
  return !userReviewHistory[userId] || !userReviewHistory[userId].includes(productId)
}

// 获取评分分布
export function getRatingDistribution(productId: string): Record<number, number> {
  const reviews = reviewsData[productId] || []
  const distribution: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  }

  reviews.forEach((review) => {
    distribution[review.rating] = (distribution[review.rating] || 0) + 1
  })

  return distribution
}

// 获取商品平均评分
export function getProductAverageRating(productId: string): number {
  const reviews = reviewsData[productId] || []
  if (reviews.length === 0) return 0

  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0)
  return totalRating / reviews.length
}

// 初始化一些示例评论数据
export function initializeReviewData() {
  const products = getAllProducts()

  products.forEach((product) => {
    if (!reviewsData[product.id]) {
      reviewsData[product.id] = []

      // 为每个商品添加1-5条随机评论
      const reviewCount = Math.floor(Math.random() * 5) + 1

      for (let i = 0; i < reviewCount; i++) {
        const rating = Math.floor(Math.random() * 5) + 1
        const isVerified = Math.random() > 0.3

        const review: Review = {
          id: `review-${Date.now()}-${i}-${Math.random().toString(36).substring(2, 9)}`,
          userId: `user-${i}`,
          userName: `用户${i + 1}`,
          userAvatar: "/diverse-avatars.png",
          rating,
          date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
          content: `这是一条示例评论，评分为${rating}星。${rating >= 4 ? "这个商品非常好用，推荐购买！" : "这个商品还有改进空间。"}`,
          helpful: Math.floor(Math.random() * 10),
          notHelpful: Math.floor(Math.random() * 3),
          isVerifiedPurchase: isVerified,
          purchaseDate: isVerified
            ? new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString()
            : undefined,
          orderNumber: isVerified ? `ORD${Math.floor(Math.random() * 10000)}` : undefined,
          replies: [],
        }

        reviewsData[product.id].push(review)
      }
    }
  })
}

// 初始化评论数据
initializeReviewData()
