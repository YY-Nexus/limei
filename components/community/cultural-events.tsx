"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Users, Filter, CalendarDays } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

interface Event {
  id: string
  title: string
  type: string
  date: string
  time: string
  location: string
  imageUrl: string
  description: string
  participants: number
  capacity: number
  isFree: boolean
}

export function CulturalEvents() {
  const [activeFilter, setActiveFilter] = useState<string>("all")
  const [showEventDetails, setShowEventDetails] = useState<string | null>(null)

  const events: Event[] = [
    {
      id: "1",
      title: "传统文化与现代设计讲座",
      type: "讲座",
      date: "2025-05-15",
      time: "19:00-21:00",
      location: "线上",
      imageUrl: "/lecture-hall.png",
      description:
        "本次讲座将探讨传统文化元素如何在现代设计中得到创新应用，邀请知名设计师分享他们将河图洛书、梅花等传统元素融入现代设计的经验与案例。",
      participants: 128,
      capacity: 200,
      isFree: true,
    },
    {
      id: "2",
      title: "梅花书法工作坊",
      type: "工作坊",
      date: "2025-05-20",
      time: "14:00-16:30",
      location: "线上",
      imageUrl: "/placeholder.svg?key=aa5oe",
      description:
        "跟随著名书法家学习以梅花为主题的书法创作，了解梅花在书法艺术中的表现手法与精神内涵，适合各级书法爱好者参与。",
      participants: 45,
      capacity: 50,
      isFree: false,
    },
    {
      id: "3",
      title: "河洛文化知识竞赛",
      type: "竞赛",
      date: "2025-06-01",
      time: "10:00-12:00",
      location: "线上",
      imageUrl: "/intense-chess-match.png",
      description:
        "测试您对河洛文化的了解程度！本次知识竞赛涵盖河图洛书、李氏文化、梅花意象等多个方面，优胜者将获得精美文化礼品。",
      participants: 210,
      capacity: 300,
      isFree: true,
    },
    {
      id: "4",
      title: "古琴演奏会：梅花三弄",
      type: "演出",
      date: "2025-06-10",
      time: "19:30-21:00",
      location: "线上",
      imageUrl: "/diverse-group-making-music.png",
      description:
        "著名古琴演奏家线上演奏《梅花三弄》等经典曲目，并讲解每首曲子背后的文化内涵与演奏技巧，带您领略古琴艺术的独特魅力。",
      participants: 156,
      capacity: 200,
      isFree: false,
    },
  ]

  const filteredEvents = activeFilter === "all" ? events : events.filter((event) => event.type === activeFilter)

  const selectedEvent = showEventDetails ? events.find((event) => event.id === showEventDetails) : null

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 mb-6">
        <Button
          variant={activeFilter === "all" ? "default" : "outline"}
          className={activeFilter === "all" ? "bg-pink-500 hover:bg-pink-600" : ""}
          onClick={() => setActiveFilter("all")}
        >
          全部活动
        </Button>
        <Button
          variant={activeFilter === "讲座" ? "default" : "outline"}
          className={activeFilter === "讲座" ? "bg-pink-500 hover:bg-pink-600" : ""}
          onClick={() => setActiveFilter("讲座")}
        >
          <Calendar className="w-4 h-4 mr-2" />
          讲座
        </Button>
        <Button
          variant={activeFilter === "工作坊" ? "default" : "outline"}
          className={activeFilter === "工作坊" ? "bg-pink-500 hover:bg-pink-600" : ""}
          onClick={() => setActiveFilter("工作坊")}
        >
          <Users className="w-4 h-4 mr-2" />
          工作坊
        </Button>
        <Button
          variant={activeFilter === "竞赛" ? "default" : "outline"}
          className={activeFilter === "竞赛" ? "bg-pink-500 hover:bg-pink-600" : ""}
          onClick={() => setActiveFilter("竞赛")}
        >
          <Filter className="w-4 h-4 mr-2" />
          竞赛
        </Button>
        <Button
          variant={activeFilter === "演出" ? "default" : "outline"}
          className={activeFilter === "演出" ? "bg-pink-500 hover:bg-pink-600" : ""}
          onClick={() => setActiveFilter("演出")}
        >
          <CalendarDays className="w-4 h-4 mr-2" />
          演出
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="bg-slate-800/50 border-pink-500/20 hover:border-pink-500/50 transition-colors overflow-hidden h-full">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={event.imageUrl || "/placeholder.svg"}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-2 right-2">
                  <Badge className="bg-pink-500">{event.type}</Badge>
                </div>
                {event.isFree && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-green-500">免费</Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold text-white mb-2">{event.title}</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-pink-400" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-pink-400" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-pink-400" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-pink-400" />
                    <span>
                      {event.participants}/{event.capacity} 人已报名
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t border-slate-700 pt-3 flex justify-between">
                <Button
                  variant="outline"
                  className="text-pink-400 border-pink-500/30"
                  onClick={() => setShowEventDetails(event.id)}
                >
                  查看详情
                </Button>
                <Button className="bg-pink-500 hover:bg-pink-600">立即报名</Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* 活动详情弹窗 */}
      {selectedEvent && (
        <Dialog open={!!showEventDetails} onOpenChange={(open) => !open && setShowEventDetails(null)}>
          <DialogContent className="bg-slate-800 border-pink-500/30 text-white max-w-3xl">
            <DialogHeader>
              <DialogTitle className="text-xl">{selectedEvent.title}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
              <div>
                <img
                  src={selectedEvent.imageUrl || "/placeholder.svg"}
                  alt={selectedEvent.title}
                  className="w-full h-auto rounded-md"
                />
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge className="bg-pink-500">{selectedEvent.type}</Badge>
                  {selectedEvent.isFree && <Badge className="bg-green-500">免费</Badge>}
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-pink-400" />
                    <span>{selectedEvent.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-pink-400" />
                    <span>{selectedEvent.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-pink-400" />
                    <span>{selectedEvent.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-pink-400" />
                    <span>
                      {selectedEvent.participants}/{selectedEvent.capacity} 人已报名
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-white mb-2">活动详情</h4>
                  <p className="text-gray-300 text-sm">{selectedEvent.description}</p>
                </div>
                <Button className="w-full bg-pink-500 hover:bg-pink-600">立即报名</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      <div className="flex justify-center mt-8">
        <Button variant="outline" className="bg-slate-800/50 border-pink-500/30 text-white">
          查看更多活动
        </Button>
      </div>
    </div>
  )
}
