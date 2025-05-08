"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "../contexts/auth-context"
import { getComments, addComment, addReply, likeComment, type Comment } from "../lib/comment-service"
import { Send, ThumbsUp, Reply, User, Clock, CornerDownRight, MessageCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface CommentsSectionProps {
  elementId: string
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({ elementId }) => {
  const { user, isAuthenticated } = useAuth()
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [newComment, setNewComment] = useState("")
  const [replyTo, setReplyTo] = useState<{ id: string; name: string } | null>(null)
  const [replyContent, setReplyContent] = useState("")

  // 加载评论
  useEffect(() => {
    const loadComments = async () => {
      setIsLoading(true)
      try {
        const data = await getComments(elementId)
        setComments(data)
      } catch (error) {
        console.error("Failed to load comments:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadComments()
  }, [elementId])

  // 提交评论
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated || !newComment.trim()) return

    try {
      const comment = await addComment(
        elementId,
        user?.id || "guest",
        user?.name || "访客",
        user?.avatar,
        newComment.trim(),
      )

      setComments((prev) => [comment, ...prev])
      setNewComment("")
    } catch (error) {
      console.error("Failed to add comment:", error)
    }
  }

  // 提交回复
  const handleSubmitReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated || !replyTo || !replyContent.trim()) return

    try {
      const reply = await addReply(
        replyTo.id,
        elementId,
        user?.id || "guest",
        user?.name || "访客",
        user?.avatar,
        replyContent.trim(),
      )

      // 更新评论列表
      setComments((prev) =>
        prev.map((comment) => {
          if (comment.id === replyTo.id) {
            return {
              ...comment,
              replies: [...(comment.replies || []), reply],
            }
          }
          return comment
        }),
      )

      setReplyTo(null)
      setReplyContent("")
    } catch (error) {
      console.error("Failed to add reply:", error)
    }
  }

  // 点赞评论
  const handleLikeComment = async (commentId: string) => {
    if (!isAuthenticated) return

    try {
      await likeComment(commentId, elementId)

      // 更新评论列表
      setComments((prev) =>
        prev.map((comment) => {
          if (comment.id === commentId) {
            return { ...comment, likes: comment.likes + 1 }
          }

          if (comment.replies) {
            const updatedReplies = comment.replies.map((reply) => {
              if (reply.id === commentId) {
                return { ...reply, likes: reply.likes + 1 }
              }
              return reply
            })

            return { ...comment, replies: updatedReplies }
          }

          return comment
        }),
      )
    } catch (error) {
      console.error("Failed to like comment:", error)
    }
  }

  // 格式化时间
  const formatTime = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp

    if (diff < 60000) return "刚刚"
    if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`
    if (diff < 2592000000) return `${Math.floor(diff / 86400000)}天前`

    const date = new Date(timestamp)
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-bold mb-4 flex items-center">
        <MessageCircle className="w-5 h-5 mr-2" />
        评论讨论
      </h3>

      {/* 评论输入框 */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmitComment} className="mb-6">
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
              {user?.avatar ? (
                <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
            <div className="flex-grow">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="分享你的想法..."
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 min-h-[80px] text-sm"
              />
              <div className="flex justify-end mt-2">
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="px-4 py-1.5 bg-pink-500 text-white rounded-md text-sm flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-3.5 h-3.5 mr-1.5" />
                  发布评论
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-gray-50 p-4 rounded-md mb-6 text-center">
          <p className="text-gray-600 mb-2">登录后参与讨论</p>
          <button className="px-4 py-1.5 bg-pink-500 text-white rounded-md text-sm">登录</button>
        </div>
      )}

      {/* 评论列表 */}
      {isLoading ? (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-pink-500"></div>
        </div>
      ) : comments.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>暂无评论，来发表第一条评论吧！</p>
        </div>
      ) : (
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="border-b border-gray-100 pb-4">
              {/* 主评论 */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                  {comment.userAvatar ? (
                    <img
                      src={comment.userAvatar || "/placeholder.svg"}
                      alt={comment.userName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center">
                    <span className="font-medium text-sm">{comment.userName}</span>
                    <span className="text-xs text-gray-500 ml-2 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatTime(comment.timestamp)}
                    </span>
                  </div>
                  <p className="text-gray-800 mt-1 text-sm">{comment.content}</p>
                  <div className="flex items-center mt-2 space-x-4">
                    <button
                      className="text-xs text-gray-500 flex items-center hover:text-pink-500"
                      onClick={() => handleLikeComment(comment.id)}
                    >
                      <ThumbsUp className="w-3.5 h-3.5 mr-1" />
                      {comment.likes > 0 ? comment.likes : "点赞"}
                    </button>
                    <button
                      className="text-xs text-gray-500 flex items-center hover:text-pink-500"
                      onClick={() => setReplyTo({ id: comment.id, name: comment.userName })}
                    >
                      <Reply className="w-3.5 h-3.5 mr-1" />
                      回复
                    </button>
                  </div>
                </div>
              </div>

              {/* 回复列表 */}
              {comment.replies && comment.replies.length > 0 && (
                <div className="ml-11 mt-3 space-y-3">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                        {reply.userAvatar ? (
                          <img
                            src={reply.userAvatar || "/placeholder.svg"}
                            alt={reply.userName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-500">
                            <User className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center">
                          <span className="font-medium text-xs">{reply.userName}</span>
                          <span className="text-xs text-gray-500 ml-2 flex items-center">
                            <Clock className="w-3 h-3 mr-0.5" />
                            {formatTime(reply.timestamp)}
                          </span>
                        </div>
                        <p className="text-gray-800 mt-0.5 text-xs">{reply.content}</p>
                        <div className="flex items-center mt-1 space-x-4">
                          <button
                            className="text-xs text-gray-500 flex items-center hover:text-pink-500"
                            onClick={() => handleLikeComment(reply.id)}
                          >
                            <ThumbsUp className="w-3 h-3 mr-0.5" />
                            {reply.likes > 0 ? reply.likes : "点赞"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 回复输入框 */}
              <AnimatePresence>
                {replyTo && replyTo.id === comment.id && isAuthenticated && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-11 mt-3"
                  >
                    <form onSubmit={handleSubmitReply}>
                      <div className="flex items-start gap-2">
                        <CornerDownRight className="w-4 h-4 text-gray-400 flex-shrink-0 mt-2" />
                        <div className="flex-grow">
                          <div className="text-xs text-gray-500 mb-1">
                            回复 <span className="font-medium">{replyTo.name}</span>:
                          </div>
                          <textarea
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                            placeholder="写下你的回复..."
                            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500 min-h-[60px] text-sm"
                          />
                          <div className="flex justify-end mt-2 space-x-2">
                            <button
                              type="button"
                              className="px-3 py-1 bg-gray-200 text-gray-700 rounded-md text-xs"
                              onClick={() => setReplyTo(null)}
                            >
                              取消
                            </button>
                            <button
                              type="submit"
                              disabled={!replyContent.trim()}
                              className="px-3 py-1 bg-pink-500 text-white rounded-md text-xs flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Send className="w-3 h-3 mr-1" />
                              回复
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
