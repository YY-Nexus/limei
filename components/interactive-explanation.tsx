"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Info, X } from "lucide-react"

interface ExplanationPoint {
  id: string
  title: string
  content: string
  position: { x: number; y: number }
}

interface InteractiveExplanationProps {
  points: ExplanationPoint[]
  width: number
  height: number
}

export const InteractiveExplanation: React.FC<InteractiveExplanationProps> = ({ points, width, height }) => {
  const [activePoint, setActivePoint] = useState<string | null>(null)

  const handlePointClick = (id: string) => {
    setActivePoint(activePoint === id ? null : id)
  }

  return (
    <div className="relative" style={{ width, height }}>
      {/* 交互点 */}
      {points.map((point) => (
        <div
          key={point.id}
          className="absolute"
          style={{
            left: `${point.position.x * 100}%`,
            top: `${point.position.y * 100}%`,
          }}
        >
          <motion.button
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
              activePoint === point.id ? "bg-pink-500 text-white" : "bg-white/80 text-gray-800 hover:bg-white"
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handlePointClick(point.id)}
          >
            {activePoint === point.id ? <X className="w-3 h-3" /> : <Info className="w-3 h-3" />}
          </motion.button>

          {/* 解说内容 */}
          <AnimatePresence>
            {activePoint === point.id && (
              <motion.div
                className="absolute z-10 bg-white rounded-lg shadow-lg p-3 w-64 text-gray-800"
                style={{
                  left: point.position.x > 0.7 ? "-270px" : "30px",
                  top: point.position.y > 0.7 ? "-120px" : "0px",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <h4 className="font-bold text-sm">{point.title}</h4>
                <p className="text-xs mt-1">{point.content}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
