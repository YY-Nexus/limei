"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, ThumbsUp, Eye, Clock, Filter, Search, PlusCircle } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { LinkHandler } from "@/components/link-handler"

interface ForumPost {
  id: string
  title: string
  author: {
    name: string
    avatar: string
  }
  category: string
  content: string
  likes: number
  comments: number
  views: number
  createdAt: string
}

export function ForumSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [newPostTitle, setNewPostTitle] = useState("")
  const [newPostContent, setNewPostContent] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const forumPosts: ForumPost[] = [
    {
      id: "1",
      title: "河图洛书的现代解读与应用",
      author: {
        name: "王文化",
        avatar: "/diverse-avatars.png",
      },
      category: "河图洛书",
      content:
        "河图洛书作为中国古代的宇宙模型，其数理结构与现代数学有着惊人的相似之处。我最近研究发现，将河图洛书的数列排布与现代分形理论结合，可以得出一些有趣的结论...",
      likes: 42,
      comments: 15,
      views: 230,
      createdAt: "2025-05-01",
    },
    {
      id: "2",
      title: "梅花意象在当代艺术中的表现",
      author: {
        name: "李艺术",
        avatar: "/diverse-group-avatars.png",
      },
      category: "梅花意象",
      content:
        "梅花作为中国传统文化中的重要意象，象征着坚韧不拔、清雅高洁的品格。在当代艺术创作中，梅花意象如何被重新诠释？我认为现代艺术家可以从以下几个方面入手...",
      likes: 38,
      comments: 23,
      views: 185,
      createdAt: "2025-04-28",
    },
    {
      id: "3",
      title: "李氏家族文化的传承与创新",
      author: {
        name: "张历史",
        avatar: "/diverse-group-avatars.png",
      },
      category: "李氏文化",
      content:
        "作为中国历史上的重要姓氏之一，李氏家族对中国文化的贡献不可忽视。从唐朝的李氏皇族到民间的李氏宗族，其文化传承与创新值得我们深入研究...",
      likes: 27,
      comments: 12,
      views: 156,
      createdAt: "2025-04-25",
    },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // 实际应用中这里会搜索帖子
    console.log("搜索:", searchQuery)
  }

  const handleCreatePost = () => {
    // 实际应用中这里会创建新帖子
    console.log("创建帖子:", { title: newPostTitle, content: newPostContent })
    setNewPostTitle("")
    setNewPostContent("")
    setIsDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <form onSubmit={handleSearch} className="flex gap-2">
          <Input
            type="text"
            placeholder="搜索帖子..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-slate-800/50 border-pink-500/30 text-white w-full sm:w-64"
          />
          <Button type="submit" variant="outline" size="icon">
            <Search className="w-4 h-4" />
          </Button>
        </form>

        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">筛选</span>
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600">
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">发布帖子</span>
                <span className="sm:hidden">发布</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-pink-500/30 text-white">
              <DialogHeader>
                <DialogTitle>发布新帖子</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label htmlFor="post-title" className="text-sm font-medium text-gray-300">
                    标题
                  </label>
                  <Input
                    id="post-title"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    placeholder="输入帖子标题..."
                    className="bg-slate-700 border-pink-500/30"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="post-content" className="text-sm font-medium text-gray-300">
                    内容
                  </label>
                  <Textarea
                    id="post-content"
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="输入帖子内容..."
                    className="bg-slate-700 border-pink-500/30 min-h-[150px]"
                  />
                </div>
                <Button
                  onClick={handleCreatePost}
                  className="w-full bg-pink-500 hover:bg-pink-600"
                  disabled={!newPostTitle.trim() || !newPostContent.trim()}
                >
                  发布
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {forumPosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <LinkHandler href={`/community/forum/${post.id}`}>
              <Card className="bg-slate-800/50 border-pink-500/20 hover:border-pink-500/50 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                        <AvatarFallback>{post.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg text-white">{post.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-pink-400">{post.author.name}</span>
                          <span className="text-xs text-gray-400">发布于 {post.createdAt}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-pink-500/20 text-pink-300 rounded-full">{post.category}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 line-clamp-2">{post.content}</p>
                </CardContent>
                <CardFooter className="border-t border-slate-700 pt-3 text-gray-400">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{post.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>10分钟阅读</span>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            </LinkHandler>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <Button variant="outline" className="bg-slate-800/50 border-pink-500/30 text-white">
          加载更多
        </Button>
      </div>
    </div>
  )
}
