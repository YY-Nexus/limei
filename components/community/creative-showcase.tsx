"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, MessageSquare, Share2, Upload, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LinkHandler } from "@/components/link-handler"

interface CreativeWork {
  id: string
  title: string
  author: {
    name: string
    avatar: string
  }
  category: string
  imageUrl: string
  description: string
  likes: number
  comments: number
}

export function CreativeShowcase() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [workTitle, setWorkTitle] = useState("")
  const [workDescription, setWorkDescription] = useState("")
  const [workCategory, setWorkCategory] = useState("")

  const creativeWorks: CreativeWork[] = [
    {
      id: "1",
      title: "梅花三弄",
      author: {
        name: "李艺术",
        avatar: "/diverse-group-avatars.png",
      },
      category: "书法",
      imageUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%8F%A4%E5%85%B8%E5%BA%AD%E9%99%A2%E4%B8%89%E7%BB%B4%E7%AB%8B%E4%BD%93%E5%9C%BA%E6%99%AF%EF%BC%8C%E7%BA%A2%E7%99%BD%E5%8F%8C%E8%89%B2%E6%A2%85%E8%8A%B1%E6%A0%91%E7%BB%BD%E6%94%BE%E7%AB%8B%E4%BD%93%E6%B5%AE%E9%9B%95%E6%95%88%E6%9E%9C%EF%BC%8C%E7%9F%B3%E6%A1%8C%E5%8F%A4%E7%90%B4%E5%BC%A6%E4%B8%9D%E5%88%86%E6%98%8E%EF%BC%8C%E7%83%AB%E9%87%91_%E6%A2%85%E8%8A%B1%E4%B8%89%E5%BC%84_%E4%B9%A6%E6%B3%95%E6%82%AC%E6%B5%AE%E9%80%8F%E5%87%BA%E5%85%89%E6%99%95%EF%BC%8C%E6%B0%B4%E5%A2%A8%E5%B1%B1%E5%B3%A6%E8%83%8C%E6%99%AF%E6%90%AD%E9%85%8D%E7%B2%92%E5%AD%90%E9%9B%BE%E6%95%88%EF%BC%8COctane%E6%B8%B2%E6%9F%9316K%E8%B6%85%E6%B8%85%20%281%29.png-QpbQM47QG4BSLFii2pnC46NehxOErQ.jpeg",
      description: "以梅花为主题的书法作品，表现梅花的高洁品格与坚韧精神。",
      likes: 56,
      comments: 12,
    },
    {
      id: "2",
      title: "河洛意境",
      author: {
        name: "张画家",
        avatar: "/diverse-group-avatars.png",
      },
      category: "绘画",
      imageUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%282%29.png-M3HN7KKesFvY90qnpKqXC4LgfNvz4M.jpeg",
      description: "以河图洛书为灵感创作的水墨画，融合了传统与现代的艺术表现手法。",
      likes: 42,
      comments: 8,
    },
    {
      id: "3",
      title: "木子木每",
      author: {
        name: "王诗人",
        avatar: "/diverse-group-avatars.png",
      },
      category: "诗词",
      imageUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E7%BA%A2%E6%A2%85%E7%99%BD%E6%A2%85%E4%BA%A4%E9%94%99%E7%9A%84%E7%AB%8B%E4%BD%93%E6%A0%91%E5%86%A0%E4%B8%8B%EF%BC%8C%E5%8F%A4%E7%90%B4%E4%B8%9D%E5%BC%A6%E5%8F%8D%E5%B0%84%E9%87%91%E5%B1%9E%E5%85%89%E6%B3%BD%EF%BC%8C%E7%9F%B3%E6%A1%8C%E7%BA%B9%E7%90%86%E5%8F%AF%E8%A7%81%E5%A2%A8%E6%B8%8D%E6%B8%97%E9%80%8F%E6%95%88%E6%9E%9C%EF%BC%8C_%E4%B8%89%E5%BC%84_%E7%AF%86%E5%AD%97%E5%91%88%E7%8E%B0%E7%83%AB%E9%87%91%E6%B5%AE%E9%9B%95%EF%BC%8C%E8%83%8C%E6%99%AF%E8%96%84%E9%9B%BE%E4%B8%AD%E9%9A%90%E7%8E%B0%E9%9D%92%E7%BB%BF%E5%B1%B1%E6%B0%B4%EF%BC%8CBlender%E6%B8%B2%E6%9F%93Cycles%E5%BC%95%E6%93%8E.png-d7kgitcZ8RobZ2vOvILO3XcDpT1uxJ.jpeg",
      description: "以李氏家族文化为主题创作的现代诗词，探索传统与现代的文化碰撞。",
      likes: 38,
      comments: 15,
    },
    {
      id: "4",
      title: "古琴演奏：梅花三弄",
      author: {
        name: "赵音乐",
        avatar: "/diverse-group-avatars.png",
      },
      category: "音乐",
      imageUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/360%E5%BA%A6%E7%8E%AF%E7%BB%95%E5%BC%8F3D%E5%BA%AD%E9%99%A2%E5%9C%BA%E6%99%AF%EF%BC%8C%E6%A2%85%E8%8A%B1%E6%A0%91%E5%86%A0%E5%BD%A2%E6%88%90%E7%90%83%E5%BD%A2%E7%BB%BD%E6%94%BE%E7%BB%93%E6%9E%84%EF%BC%8C%E4%B9%A6%E6%B3%95%E6%96%87%E5%AD%97%E7%8E%AF%E7%BB%95%E6%A0%91%E5%B9%B2%E8%9E%BA%E6%97%8B%E4%B8%8A%E5%8D%87%EF%BC%8C%E5%8F%A4%E7%90%B4%E9%9D%A2%E6%9D%BF%E5%B1%95%E7%8E%B0%E6%9C%A8%E7%BA%B9%E7%BB%86%E8%8A%82%EF%BC%8C%E6%B0%B4%E5%A2%A8%E8%83%8C%E6%99%AF%E5%B1%82%E5%8F%A0%E4%B8%83%E9%87%8D%E5%B1%B1%E5%B3%A6%EF%BC%8CRedshift%E6%B8%B2%E6%9F%9316K%E7%94%B5%E5%BD%B1%E7%BA%A7%E7%94%BB%E8%B4%A8.png-g5ww32pLxVRO1WaSq3eGDyILLGQc5c.jpeg",
      description: "传统古琴名曲《梅花三弄》的现代演绎，展现古典音乐的永恒魅力。",
      likes: 45,
      comments: 10,
    },
  ]

  const filteredWorks =
    activeCategory === "all" ? creativeWorks : creativeWorks.filter((work) => work.category === activeCategory)

  const handleUpload = () => {
    // 实际应用中这里会上传作品
    console.log("上传作品:", { title: workTitle, description: workDescription, category: workCategory })
    setWorkTitle("")
    setWorkDescription("")
    setWorkCategory("")
    setIsUploadDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory} className="w-full sm:w-auto">
          <TabsList className="bg-slate-800/50 border border-pink-500/30 p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-pink-500">
              全部
            </TabsTrigger>
            <TabsTrigger value="书法" className="data-[state=active]:bg-pink-500">
              书法
            </TabsTrigger>
            <TabsTrigger value="绘画" className="data-[state=active]:bg-pink-500">
              绘画
            </TabsTrigger>
            <TabsTrigger value="诗词" className="data-[state=active]:bg-pink-500">
              诗词
            </TabsTrigger>
            <TabsTrigger value="音乐" className="data-[state=active]:bg-pink-500">
              音乐
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">筛选</span>
          </Button>

          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600">
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">上传作品</span>
                <span className="sm:hidden">上传</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-pink-500/30 text-white">
              <DialogHeader>
                <DialogTitle>上传创作作品</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label htmlFor="work-title" className="text-sm font-medium text-gray-300">
                    作品标题
                  </label>
                  <Input
                    id="work-title"
                    value={workTitle}
                    onChange={(e) => setWorkTitle(e.target.value)}
                    placeholder="输入作品标题..."
                    className="bg-slate-700 border-pink-500/30"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="work-category" className="text-sm font-medium text-gray-300">
                    作品类别
                  </label>
                  <Select value={workCategory} onValueChange={setWorkCategory}>
                    <SelectTrigger className="bg-slate-700 border-pink-500/30">
                      <SelectValue placeholder="选择类别" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-700 border-pink-500/30">
                      <SelectItem value="书法">书法</SelectItem>
                      <SelectItem value="绘画">绘画</SelectItem>
                      <SelectItem value="诗词">诗词</SelectItem>
                      <SelectItem value="音乐">音乐</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="work-description" className="text-sm font-medium text-gray-300">
                    作品描述
                  </label>
                  <Textarea
                    id="work-description"
                    value={workDescription}
                    onChange={(e) => setWorkDescription(e.target.value)}
                    placeholder="描述您的作品..."
                    className="bg-slate-700 border-pink-500/30 min-h-[100px]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">上传图片</label>
                  <div className="border-2 border-dashed border-pink-500/30 rounded-md p-6 text-center cursor-pointer hover:border-pink-500/50 transition-colors">
                    <Upload className="w-8 h-8 mx-auto text-gray-400" />
                    <p className="mt-2 text-sm text-gray-400">点击或拖拽文件到此处上传</p>
                    <p className="mt-1 text-xs text-gray-500">支持 JPG, PNG, GIF 格式，最大 10MB</p>
                  </div>
                </div>
                <Button
                  onClick={handleUpload}
                  className="w-full bg-pink-500 hover:bg-pink-600"
                  disabled={!workTitle.trim() || !workDescription.trim() || !workCategory}
                >
                  上传
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredWorks.map((work, index) => (
          <motion.div
            key={work.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <LinkHandler href={`/community/creative/${work.id}`}>
              <Card className="bg-slate-800/50 border-pink-500/20 hover:border-pink-500/50 transition-colors overflow-hidden">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={work.imageUrl || "/placeholder.svg"}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="text-xs px-2 py-1 bg-pink-500/80 text-white rounded-full">{work.category}</span>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Avatar>
                      <AvatarImage src={work.author.avatar || "/placeholder.svg"} alt={work.author.name} />
                      <AvatarFallback>{work.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium text-white">{work.title}</h3>
                      <p className="text-sm text-gray-400">{work.author.name}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm line-clamp-2">{work.description}</p>
                </CardContent>
                <CardFooter className="border-t border-slate-700 pt-3 text-gray-400">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span>{work.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>{work.comments}</span>
                    </div>
                    <div className="flex items-center gap-1 ml-auto">
                      <Share2 className="w-4 h-4" />
                      <span>分享</span>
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
