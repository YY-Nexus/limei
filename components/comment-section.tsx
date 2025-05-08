"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button3d } from "@/components/ui/button-3d"
import { Textarea } from "@/components/ui/textarea"
import { Send, MessageSquare } from "lucide-react"

interface Comment {
  id: string
  author: string
  avatar: string
  content: string
  timestamp: string
}

export function CommentSection() {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      author: "文化爱好者",
      avatar: "/placeholder.svg?height=40&width=40",
      content: "河洛文化的数理哲学思想真是博大精深，通过这个平台了解到了很多以前不知道的知识。",
      timestamp: "2025-04-06 14:30",
    },
    {
      id: "2",
      author: "科技达人",
      avatar: "/placeholder.svg?height=40&width=40",
      content: "将VR技术与传统文化结合得如此完美，让我能够身临其境地感受古代智慧，这种体验方式非常创新！",
      timestamp: "2025-04-08 09:45",
    },
    {
      id: "3",
      author: "历史研究者",
      avatar: "/placeholder.svg?height=40&width=40",
      content: "木子木每的解读很有深度，让我对李氏家族的文化传承有了新的认识，期待平台能提供更多类似的内容。",
      timestamp: "2025-04-10 16:20",
    },
  ])
  const [newComment, setNewComment] = useState("")

  const handleSubmit = () => {
    if (!newComment.trim()) return

    const comment: Comment = {
      id: Date.now().toString(),
      author: "访客用户",
      avatar: "/placeholder.svg?height=40&width=40",
      content: newComment,
      timestamp: new Date().toISOString().slice(0, 10) + " " + new Date().toTimeString().slice(0, 5),
    }

    setComments([...comments, comment])
    setNewComment("")
  }

  return (
    <div className="mt-8 space-y-6 max-w-3xl mx-auto">
      <motion.h3
        className="text-xl font-bold text-center text-pink-300"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <MessageSquare className="inline-block mr-2 mb-1" />
        用户评论与分享
      </motion.h3>

      <div className="space-y-4">
        {comments.map((comment, index) => (
          <motion.div
            key={comment.id}
            className="bg-slate-800/50 rounded-lg p-4 border border-pink-500/30"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex items-start space-x-3">
              <Avatar>
                <AvatarImage src={comment.avatar} alt={comment.author} />
                <AvatarFallback>{comment.author[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-white">{comment.author}</span>
                  <span className="text-xs text-gray-400">{comment.timestamp}</span>
                </div>
                <p className="text-gray-300">{comment.content}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="flex space-x-3 bg-slate-800/30 p-4 rounded-lg border border-pink-500/30"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Avatar>
          <AvatarFallback>访</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <Textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="分享您的想法和体验..."
            className="bg-slate-800/50 border-pink-500/30 resize-none text-white"
            rows={3}
          />
          <div className="flex justify-end">
            <Button3d onClick={handleSubmit} disabled={!newComment.trim()}>
              <Send className="w-4 h-4 mr-2" />
              发表评论
            </Button3d>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
