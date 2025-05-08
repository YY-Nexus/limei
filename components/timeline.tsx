"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

export interface TimelineEvent {
  id: string
  year: string
  title: string
  description: string
  imageSrc?: string
}

interface TimelineProps {
  events: TimelineEvent[]
  title?: string
}

export const Timeline: React.FC<TimelineProps> = ({ events, title }) => {
  const [activeEventIndex, setActiveEventIndex] = useState(0)
  const [containerWidth, setContainerWidth] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // 获取容器宽度
  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth)
    }

    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const navigateEvent = (direction: number) => {
    setActiveEventIndex((prev) => {
      const newIndex = prev + direction
      if (newIndex < 0) return events.length - 1
      if (newIndex >= events.length) return 0
      return newIndex
    })
  }

  const activeEvent = events[activeEventIndex]

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      {title && <h3 className="text-lg font-bold mb-4">{title}</h3>}

      {/* 时间线导航 */}
      <div ref={containerRef} className="relative h-16 mb-6 border-b border-gray-200">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full flex items-center transition-transform duration-500"
            style={{
              transform: `translateX(${containerWidth / 2 - (activeEventIndex * 100) - 50}px)`,
              width: `${events.length * 100}px`,
            }}
          >
            {events.map((event, index) => (
              <div
                key={event.id}
                className={`w-[100px] flex flex-col items-center cursor-pointer transition-all duration-300 ${
                  index === activeEventIndex ? "scale-110" : "opacity-60 hover:opacity-80"
                }`}
                onClick={() => setActiveEventIndex(index)}
              >
                <div
                  className={`w-4 h-4 rounded-full mb-2 ${index === activeEventIndex ? "bg-pink-500" : "bg-gray-300"}`}
                />
                <div className="text-xs font-bold">{event.year}</div>
                <div
                  className={`h-8 w-0.5 absolute bottom-0 ${
                    index === activeEventIndex ? "bg-pink-500" : "bg-gray-300"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* 导航按钮 */}
        <button
          className="absolute left-0 top-1/2 -translate-y-1/2 p-1 bg-white rounded-full shadow-md z-10"
          onClick={() => navigateEvent(-1)}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          className="absolute right-0 top-1/2 -translate-y-1/2 p-1 bg-white rounded-full shadow-md z-10"
          onClick={() => navigateEvent(1)}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 事件内容 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeEvent.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <h3 className="text-lg font-bold mb-2">{activeEvent.title}</h3>
            <p className="text-gray-700 text-sm">{activeEvent.description}</p>
          </div>
          {activeEvent.imageSrc && (
            <div className="h-40 overflow-hidden rounded-md">
              <img
                src={activeEvent.imageSrc || "/placeholder.svg"}
                alt={activeEvent.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
