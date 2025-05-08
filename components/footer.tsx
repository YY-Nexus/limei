"use client"

import { Heart } from "lucide-react"
import { motion } from "framer-motion"
import { LinkHandler } from "@/components/link-handler"

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-pink-500/20 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
                <span className="text-white font-bold">李</span>
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-pink-500">
                河洛智联
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              传承千年智慧，拥抱科技未来。
              <br />
              让传统文化在数字时代焕发新生。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-medium mb-4">探索</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <LinkHandler href="/#heritage" className="hover:text-pink-300 transition-colors inline-block">
                  文化传承
                </LinkHandler>
              </li>
              <li>
                <LinkHandler href="/#interaction" className="hover:text-pink-300 transition-colors inline-block">
                  智能交互
                </LinkHandler>
              </li>
              <li>
                <LinkHandler href="/emotion" className="hover:text-pink-300 transition-colors inline-block">
                  情感连接
                </LinkHandler>
              </li>
              <li>
                <LinkHandler href="/#vr" className="hover:text-pink-300 transition-colors inline-block">
                  VR体验
                </LinkHandler>
              </li>
              <li>
                <LinkHandler href="/fashion" className="hover:text-pink-300 transition-colors inline-block">
                  时尚展示
                </LinkHandler>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-medium mb-4">资源</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <LinkHandler href="#" className="hover:text-pink-300 transition-colors inline-block">
                  文化百科
                </LinkHandler>
              </li>
              <li>
                <LinkHandler href="#" className="hover:text-pink-300 transition-colors inline-block">
                  开发文档
                </LinkHandler>
              </li>
              <li>
                <LinkHandler href="#" className="hover:text-pink-300 transition-colors inline-block">
                  API接口
                </LinkHandler>
              </li>
              <li>
                <LinkHandler href="#" className="hover:text-pink-300 transition-colors inline-block">
                  合作伙伴
                </LinkHandler>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-white font-medium mb-4">联系我们</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <span className="text-pink-400 mr-2">@</span>
                15737927207@139.com
              </li>
              <li className="flex items-center">
                <span className="text-pink-400 mr-2">☎</span>
                +86 15737927207
              </li>
              <li className="flex items-center">
                <span className="text-pink-400 mr-2">⌂</span>
                中国·洛阳
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 pt-6 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-sm">© 2023 河洛智联. 保留所有权利.</p>
          <div className="flex items-center space-x-1 text-gray-500 text-sm mt-4 md:mt-0">
            <span>用</span>
            <Heart className="w-4 h-4 text-pink-500" />
            <span>与智慧创造</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
