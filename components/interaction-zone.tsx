"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { MessageSquare, Sparkles, Zap, RefreshCw, Mic, MicOff } from "lucide-react"
import { Button3d } from "@/components/ui/button-3d"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { usePreferences } from "@/contexts/preferences-context"

interface Message {
  role: "user" | "assistant"
  content: string
}

// Custom scrollbar styles
const scrollbarStyles = `
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: rgba(15, 23, 42, 0.3);
    border-radius: 10px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(236, 72, 153, 0.3);
    border-radius: 10px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(236, 72, 153, 0.5);
  }
`

// Define SpeechRecognition interface
declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

export function InteractionZone() {
  const { reducedMotion } = usePreferences()
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "您好！我是河洛智联助手，很高兴与您交流。请问有什么我可以帮助您的吗？",
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // 初始化语音识别
  useEffect(() => {
    if (typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.lang = "zh-CN"
      recognitionRef.current.interimResults = false
      recognitionRef.current.maxAlternatives = 1

      recognitionRef.current.onresult = (event: any) => {
        const speechResult = event.results[0][0].transcript
        setInput(speechResult)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }
    }
  }, [])

  // 滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" })
  }, [messages, reducedMotion])

  // Add custom scrollbar styles
  useEffect(() => {
    const styleElement = document.createElement("style")
    styleElement.textContent = scrollbarStyles
    document.head.appendChild(styleElement)

    return () => {
      document.head.removeChild(styleElement)
    }
  }, [])

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = { role: "user", content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "河洛文化源远流长，融合了古代中国的天文、数学与哲学思想。",
        "木子木每，寓意李氏家族的梅花精神，象征坚韧与高洁。",
        "智能科技与传统文化的融合，为我们提供了新的文化传承方式。",
        "真情与智能相结合，创造更加丰富的人机交互体验。",
        "传统智慧在现代科技的助力下，焕发出新的生机与活力。",
      ]

      const aiMessage: Message = {
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "聊天已重置。有什么我可以帮助您的吗？",
      },
    ])
  }

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }
      setIsListening(false)
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.start()
        setIsListening(true)
      }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8 px-4 sm:px-0">
      <motion.div
        className="lg:col-span-2 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0.1 : 0.5 }}
      >
        <Card className="bg-slate-800/50 border-pink-500/20 h-full">
          <CardContent className="p-4 md:p-6">
            <div className="flex flex-col h-[400px] md:h-[450px]">
              <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2 custom-scrollbar" aria-live="polite">
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg px-4 py-2 ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-pink-400 to-pink-600 text-white"
                          : "bg-slate-700 text-gray-100"
                      }`}
                    >
                      {message.content}
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-700 text-gray-100 rounded-lg px-4 py-2 max-w-[85%]">
                      <div className="flex space-x-2">
                        <div
                          className="w-2 h-2 rounded-full bg-pink-400 animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <div
                          className="w-2 h-2 rounded-full bg-pink-400 animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <div
                          className="w-2 h-2 rounded-full bg-pink-400 animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="输入您的问题..."
                  className="flex-1 bg-slate-700 border-pink-500/30 text-white"
                  aria-label="聊天输入框"
                />
                <div className="flex space-x-2">
                  <Button3d
                    variant="outline"
                    size="sm"
                    onClick={toggleListening}
                    className={`${isListening ? "border-pink-500" : ""}`}
                    aria-label={isListening ? "停止语音输入" : "开始语音输入"}
                    title={isListening ? "停止语音输入" : "开始语音输入"}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </Button3d>
                  <Button3d
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="flex-1 sm:flex-none"
                    aria-label="发送消息"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    发送
                  </Button3d>
                  <Button3d variant="secondary" size="sm" onClick={clearChat} aria-label="清空聊天" title="清空聊天">
                    <RefreshCw className="w-4 h-4" />
                  </Button3d>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0.1 : 0.5, delay: 0.2 }}
      >
        <Card className="bg-slate-800/50 border-pink-500/20 overflow-hidden">
          <CardContent className="p-0">
            <div className="bg-gradient-to-r from-pink-500/20 to-pink-600/20 p-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-pink-400" />
                智能推荐
              </h3>
            </div>
            <div className="p-4 space-y-3">
              {["河洛文化的现代意义是什么？", "如何将传统文化与科技结合？", "木子木每的寓意"].map(
                (suggestion, index) => (
                  <Button3d
                    key={index}
                    variant="ghost"
                    className="w-full justify-start text-left"
                    onClick={() => {
                      setInput(suggestion)
                    }}
                    aria-label={`建议问题: ${suggestion}`}
                  >
                    <Zap className="w-4 h-4 mr-2 text-pink-400" />
                    {suggestion}
                  </Button3d>
                ),
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-pink-500/20">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-400 mb-2">智能交互功能由河洛智联提供</p>
              <div className="inline-flex items-center justify-center space-x-1 text-pink-400">
                <span className="animate-pulse">•</span>
                <span className="text-xs">实时在线</span>
                <span className="animate-pulse">•</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
