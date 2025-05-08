"use client"

import type React from "react"

import { useState } from "react"
import { Share2, Copy, X, Facebook, Twitter, Linkedin } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface ShareButtonProps {
  title: string
  description?: string
  url?: string
  image?: string
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  title,
  description = "",
  url = window.location.href,
  image,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const toggleShare = () => {
    setIsOpen(!isOpen)
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const shareToFacebook = () => {
    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`
    window.open(shareUrl, "_blank")
  }

  const shareToTwitter = () => {
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
    window.open(shareUrl, "_blank")
  }

  const shareToLinkedin = () => {
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    window.open(shareUrl, "_blank")
  }

  return (
    <div className="relative">
      <button
        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
        onClick={toggleShare}
        aria-label="分享"
      >
        <Share2 className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg z-10 overflow-hidden"
          >
            <div className="p-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-medium text-gray-700">分享</h3>
              <button className="p-1 text-gray-500 hover:text-gray-700 rounded-full" onClick={() => setIsOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4">
              <div className="flex justify-center space-x-4 mb-4">
                <button
                  className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
                  onClick={shareToFacebook}
                  aria-label="分享到Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </button>
                <button
                  className="p-2 bg-blue-400 text-white rounded-full hover:bg-blue-500"
                  onClick={shareToTwitter}
                  aria-label="分享到Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </button>
                <button
                  className="p-2 bg-blue-700 text-white rounded-full hover:bg-blue-800"
                  onClick={shareToLinkedin}
                  aria-label="分享到LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </button>
              </div>

              <div className="relative">
                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                  <div className="flex-grow p-2 bg-gray-50 text-gray-600 text-sm truncate">{url}</div>
                  <button
                    className="p-2 bg-gray-100 border-l border-gray-300 text-gray-700 hover:bg-gray-200"
                    onClick={handleCopyLink}
                    aria-label="复制链接"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <AnimatePresence>
                  {copied && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 right-0 mt-2 p-2 bg-green-100 text-green-800 text-xs rounded-md text-center"
                    >
                      链接已复制到剪贴板
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
