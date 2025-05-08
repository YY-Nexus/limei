// 评论类型定义
export interface Comment {
  id: string
  elementId: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  timestamp: number
  likes: number
  replies?: Comment[]
}

// 模拟评论数据
const MOCK_COMMENTS: Record<string, Comment[]> = {
  landscape: [
    {
      id: "comment1",
      elementId: "landscape",
      userId: "user1",
      userName: "文化爱好者",
      userAvatar: "/images/avatars/user1.jpg",
      content: "山水画是中国传统绘画的精髓，我特别喜欢其中的留白艺术，给人无限遐想空间。",
      timestamp: Date.now() - 86400000 * 2, // 2天前
      likes: 15,
      replies: [
        {
          id: "reply1",
          elementId: "landscape",
          userId: "user2",
          userName: "艺术研究者",
          userAvatar: "/images/avatars/user2.jpg",
          content: "完全同意！留白不仅是一种艺术手法，更是一种哲学思想的体现。",
          timestamp: Date.now() - 86400000, // 1天前
          likes: 8,
        },
      ],
    },
    {
      id: "comment2",
      elementId: "landscape",
      userId: "user3",
      userName: "历史学者",
      userAvatar: "/images/avatars/user3.jpg",
      content: "宋代山水画的发展达到了巅峰，范宽、郭熙、李唐等大师的作品至今仍有深远影响。",
      timestamp: Date.now() - 86400000 * 5, // 5天前
      likes: 12,
    },
  ],
  calligraphy: [
    {
      id: "comment3",
      elementId: "calligraphy",
      userId: "user4",
      userName: "书法爱好者",
      userAvatar: "/images/avatars/user4.jpg",
      content: "书法是汉字的艺术，每一笔每一画都蕴含着丰富的情感和力量。我学习书法多年，越学越觉其中奥妙无穷。",
      timestamp: Date.now() - 86400000 * 3, // 3天前
      likes: 20,
    },
  ],
  porcelain: [
    {
      id: "comment4",
      elementId: "porcelain",
      userId: "user5",
      userName: "陶瓷收藏家",
      userAvatar: "/images/avatars/user5.jpg",
      content: '宋代五大名窑的作品是中国瓷器艺术的巅峰，尤其是汝窑的天青釉，那种"雨过天青云破处"的美感无与伦比。',
      timestamp: Date.now() - 86400000 * 7, // 7天前
      likes: 18,
    },
  ],
}

// 获取评论
export const getComments = async (elementId: string): Promise<Comment[]> => {
  // 模拟API请求延迟
  await new Promise((resolve) => setTimeout(resolve, 500))
  return MOCK_COMMENTS[elementId] || []
}

// 添加评论
export const addComment = async (
  elementId: string,
  userId: string,
  userName: string,
  userAvatar: string | undefined,
  content: string,
): Promise<Comment> => {
  // 模拟API请求延迟
  await new Promise((resolve) => setTimeout(resolve, 800))

  const newComment: Comment = {
    id: `comment${Date.now()}`,
    elementId,
    userId,
    userName,
    userAvatar,
    content,
    timestamp: Date.now(),
    likes: 0,
  }

  // 更新模拟数据
  if (!MOCK_COMMENTS[elementId]) {
    MOCK_COMMENTS[elementId] = []
  }

  MOCK_COMMENTS[elementId].unshift(newComment)

  return newComment
}

// 添加回复
export const addReply = async (
  commentId: string,
  elementId: string,
  userId: string,
  userName: string,
  userAvatar: string | undefined,
  content: string,
): Promise<Comment> => {
  // 模拟API请求延迟
  await new Promise((resolve) => setTimeout(resolve, 800))

  const newReply: Comment = {
    id: `reply${Date.now()}`,
    elementId,
    userId,
    userName,
    userAvatar,
    content,
    timestamp: Date.now(),
    likes: 0,
  }

  // 更新模拟数据
  if (MOCK_COMMENTS[elementId]) {
    const parentComment = MOCK_COMMENTS[elementId].find((comment) => comment.id === commentId)
    if (parentComment) {
      if (!parentComment.replies) {
        parentComment.replies = []
      }
      parentComment.replies.push(newReply)
    }
  }

  return newReply
}

// 点赞评论
export const likeComment = async (commentId: string, elementId: string): Promise<void> => {
  // 模拟API请求延迟
  await new Promise((resolve) => setTimeout(resolve, 300))

  // 更新模拟数据
  if (MOCK_COMMENTS[elementId]) {
    // 查找主评论
    const comment = MOCK_COMMENTS[elementId].find((c) => c.id === commentId)
    if (comment) {
      comment.likes += 1
      return
    }

    // 查找回复评论
    for (const mainComment of MOCK_COMMENTS[elementId]) {
      if (mainComment.replies) {
        const reply = mainComment.replies.find((r) => r.id === commentId)
        if (reply) {
          reply.likes += 1
          return
        }
      }
    }
  }
}
