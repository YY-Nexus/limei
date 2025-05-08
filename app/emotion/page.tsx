"use client"

import { motion } from "framer-motion"
import { LayoutWrapper } from "../layout-wrapper"
import { EmotionalConnection } from "@/components/emotional-connection"
import { CommentSection } from "@/components/comment-section"

export default function EmotionPage() {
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
            情感连接
          </motion.h1>

          <motion.p
            className="text-center text-gray-300 max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            在科技与传统的交汇处，我们发现了最真挚的情感连接。
            以下是用户分享的真实体验，展现了智能科技如何丰富我们的文化体验与情感世界。
          </motion.p>

          <div className="space-y-16">
            <section>
              <EmotionalConnection />
            </section>

            <section>
              <CommentSection />
            </section>
          </div>
        </div>
      </main>
    </LayoutWrapper>
  )
}
