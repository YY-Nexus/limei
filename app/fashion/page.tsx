"use client"

import AlternatingCarousel from "@/components/alternating-carousel"
import { LayoutWrapper } from "../layout-wrapper"
import FashionGallery from "@/components/fashion-gallery"
import { motion } from "framer-motion"
import { FashionCultureFusion } from "@/components/fashion-culture-fusion"

export default function FashionPage() {
  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white relative z-10 pt-20">
        <div className="container mx-auto px-4 py-12">
          <motion.h1
            className="text-3xl md:text-4xl font-bold text-center mb-8 text-pink-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            时尚服饰展示
          </motion.h1>

          {/* 文化与时尚融合部分 */}
          <section className="mb-16">
            <FashionCultureFusion />
          </section>

          <div className="space-y-16">
            {/* 交叉轮播展示 */}
            <section>
              <motion.h2
                className="text-2xl font-bold mb-6 text-center text-white"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                精选搭配 - 交叉轮播
              </motion.h2>
              <motion.p
                className="text-gray-300 text-center mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                白色、绿色、粉色系列交叉展示，突显不同色彩的时尚魅力，每种颜色都代表着不同的职场风格与个性。
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <AlternatingCarousel />
              </motion.div>
            </section>

            {/* 主题画廊展示 */}
            <section>
              <motion.h2
                className="text-2xl font-bold mb-6 text-center text-white"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                主题系列 - 分类展示
              </motion.h2>
              <motion.p
                className="text-gray-300 text-center mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                按照色彩主题分类展示各系列服饰，包括红色系列、黄色系列、皮革系列和格纹系列。
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <FashionGallery />
              </motion.div>
            </section>
          </div>
        </div>
      </main>
    </LayoutWrapper>
  )
}
