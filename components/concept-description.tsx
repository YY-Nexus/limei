"use client"

import { motion } from "framer-motion"
import { Cpu, Code, BookOpen, Heart } from "lucide-react"

export function ConceptDescription() {
  const concepts = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "河洛文明传承",
      description: "源自中华五千年文明，河图洛书蕴含宇宙规律与智慧，承载着华夏先民对自然与社会的深刻洞察。",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "木子木每之意",
      description: "百家姓之李，木每代表梅花之香，映射本质之真，勿忘本，莫轻浮岁月，彰显中华文化的精神内核。",
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "智能科技融合",
      description: "以现代科技为载体，将传统文化精髓注入数字时代，实现古今交融，智慧共生。",
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "创新与传承",
      description: "在尊重传统的基础上推陈出新，让华夏文明在智能时代焕发新的生机与活力。",
    },
  ]

  return (
    <div className="w-full max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <p className="text-xl text-pink-300 font-medium mb-4">传承千年智慧 · 拥抱科技未来</p>
        <p className="text-gray-300 px-4 sm:px-0">
          以河洛文明为根基，融合现代智能科技，传承"木子木每"之精神，
          打造既符合当下时代潮流，又不失华夏文明传承之真挚的文化载体。
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 px-4 sm:px-0">
        {concepts.map((concept, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
            className="bg-slate-800/50 backdrop-blur-sm border border-pink-500/30 rounded-lg p-4 md:p-6 hover:border-pink-500/50 transition-all duration-300"
          >
            <div className="flex items-start space-x-4">
              <div className="bg-gradient-to-br from-pink-400 to-pink-600 p-3 rounded-lg text-white shrink-0">
                {concept.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-pink-300 mb-2">{concept.title}</h3>
                <p className="text-gray-300 text-sm">{concept.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-12 text-center"
      >
        <p className="text-sm text-gray-400 italic">"上善若水，厚德载物。传承不息，创新不止。"</p>
      </motion.div>
    </div>
  )
}
