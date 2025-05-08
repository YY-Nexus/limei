"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Trash2, X } from "lucide-react"
import { useFavorites, type FavoriteItem } from "../contexts/favorites-context"

export const FavoritesPanel: React.FC = () => {
  const { favorites, removeFavorite, clearFavorites } = useFavorites()
  const [isOpen, setIsOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<FavoriteItem | null>(null)

  const togglePanel = () => {
    setIsOpen(!isOpen)
  }

  const handleItemClick = (item: FavoriteItem) => {
    setSelectedItem(item)
  }

  const closeDetail = () => {
    setSelectedItem(null)
  }

  if (favorites.length === 0 && !isOpen) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {/* 收藏按钮 */}
      <button
        className="flex items-center justify-center p-3 bg-pink-500 text-white rounded-full shadow-lg hover:bg-pink-600 transition-colors"
        onClick={togglePanel}
      >
        <Heart className={`w-5 h-5 ${isOpen ? "fill-white" : ""}`} />
        {!isOpen && favorites.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {favorites.length}
          </span>
        )}
      </button>

      {/* 收藏面板 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 20, height: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-14 right-0 w-72 bg-white rounded-lg shadow-xl overflow-hidden"
          >
            <div className="p-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-bold text-gray-700 flex items-center">
                <Heart className="w-4 h-4 mr-2 text-pink-500" />
                我的收藏 ({favorites.length})
              </h3>
              <div className="flex items-center space-x-2">
                {favorites.length > 0 && (
                  <button className="p-1 text-gray-500 hover:text-red-500" onClick={clearFavorites} title="清空收藏">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button className="p-1 text-gray-500 hover:text-gray-700" onClick={togglePanel} title="关闭">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {favorites.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <p>暂无收藏内容</p>
              </div>
            ) : (
              <div className="max-h-80 overflow-y-auto">
                {favorites.map((item) => (
                  <div
                    key={item.id}
                    className="p-2 border-b border-gray-100 hover:bg-gray-50 cursor-pointer flex items-center"
                    onClick={() => handleItemClick(item)}
                  >
                    {item.imageSrc && (
                      <div className="w-10 h-10 rounded overflow-hidden mr-2 flex-shrink-0">
                        <img
                          src={item.imageSrc || "/placeholder.svg"}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-grow min-w-0">
                      <h4 className="font-medium text-sm truncate">{item.title}</h4>
                      <p className="text-xs text-gray-500 truncate">{item.type === "element" ? "文化元素" : "图片"}</p>
                    </div>
                    <button
                      className="p-1 text-gray-400 hover:text-red-500"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeFavorite(item.id)
                      }}
                      title="移除"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 详情模态框 */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
            onClick={closeDetail}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem.imageSrc && (
                <div className="w-full h-48 overflow-hidden">
                  <img
                    src={selectedItem.imageSrc || "/placeholder.svg"}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{selectedItem.title}</h3>
                {selectedItem.description && <p className="text-gray-700 mb-4">{selectedItem.description}</p>}
                <div className="text-xs text-gray-500">收藏于 {new Date(selectedItem.timestamp).toLocaleString()}</div>
                <div className="mt-4 flex justify-end">
                  <button
                    className="px-4 py-2 bg-gray-200 rounded-md text-gray-700 hover:bg-gray-300"
                    onClick={closeDetail}
                  >
                    关闭
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
