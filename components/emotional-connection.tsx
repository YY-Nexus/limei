"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Heart, MessageCircle, Share2, ThumbsUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface Story {
  id: number
  author: string
  avatar: string
  content: string
  image?: string
  likes: number
  comments: number
  isLiked: boolean
}

export function EmotionalConnection() {
  const [stories, setStories] = useState<Story[]>([
    {
      id: 1,
      author: "李梅",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "今天与智能助手一起探索了河洛文化的奥秘，感受到了传统与现代的完美融合。科技不仅没有冷漠，反而让我们与传统文化��连接更加紧密。",
      image: "/placeholder.svg?height=300&width=500",
      likes: 42,
      comments: 5,
      isLiked: false,
    },
    {
      id: 2,
      author: "王华",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "VR体验中的河图洛书展示让我仿佛穿越时空，与古人对话。这种沉浸式的学习方式，让传统文化变得如此生动。感谢科技带来的这种可能性！",
      likes: 28,
      comments: 3,
      isLiked: false,
    },
    {
      id: 3,
      author: "张明",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "智能与情感并不冲突，今天的互动体验证明了这一点。当AI理解了我对传统文化的热爱，并给出了个性化的解读，那一刻我感受到了真正的连接。",
      image: "/placeholder.svg?height=300&width=500",
      likes: 36,
      comments: 7,
      isLiked: false,
    },
  ])

  const handleLike = (id: number) => {
    setStories(
      stories.map((story) => {
        if (story.id === id) {
          return {
            ...story,
            likes: story.isLiked ? story.likes - 1 : story.likes + 1,
            isLiked: !story.isLiked,
          }
        }
        return story
      }),
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-0">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center text-gray-300 mb-8"
      >
        在科技与传统的交汇处，我们发现了最真挚的情感连接。
        以下是用户分享的真实体验，展现了智能科技如何丰富我们的文化体验与情感世界。
      </motion.p>

      <div className="space-y-4 md:space-y-6">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="transition-all duration-300"
          >
            <Card className="bg-slate-800/70 border-slate-700 overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Avatar>
                      <AvatarImage src={story.avatar} alt={story.author} />
                      <AvatarFallback>{story.author[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{story.author}</div>
                      <div className="text-xs text-gray-400">用户分享</div>
                    </div>
                  </div>
                  <p className="text-gray-200 mb-3">{story.content}</p>
                  {story.image && (
                    <motion.div
                      className="rounded-md overflow-hidden mb-3"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <img src={story.image || "/placeholder.svg"} alt="Story" className="w-full h-auto" />
                    </motion.div>
                  )}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                    <motion.button
                      className={`flex items-center space-x-1 px-3 py-1 rounded-md ${story.isLiked ? "text-red-500" : "text-gray-400"}`}
                      onClick={() => handleLike(story.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart className={`w-4 h-4 ${story.isLiked ? "fill-red-500" : ""}`} />
                      <span>{story.likes}</span>
                    </motion.button>
                    <motion.button
                      className="flex items-center space-x-1 px-3 py-1 rounded-md text-gray-400"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{story.comments}</span>
                    </motion.button>
                    <motion.button
                      className="flex items-center space-x-1 px-3 py-1 rounded-md text-gray-400"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Share2 className="w-4 h-4" />
                      <span>分享</span>
                    </motion.button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-8 text-center"
      >
        <motion.button
          className="px-4 py-2 rounded-md bg-gradient-to-r from-amber-500 to-red-500 text-white font-medium flex items-center justify-center mx-auto"
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.2)" }}
          whileTap={{ scale: 0.95 }}
        >
          <ThumbsUp className="w-4 h-4 mr-2" />
          分享您的体验
        </motion.button>
      </motion.div>
    </div>
  )
}
