"use client"

import { motion } from "framer-motion"

export function FashionCultureFusion() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <h2 className="text-2xl font-bold text-pink-300">传统文化与现代时尚的融合</h2>
        <p className="text-gray-300">
          我们的设计灵感源自中国传统文化元素，如梅花、古琴、书法等，将这些元素与现代时尚服饰相结合，创造出既有传统韵味又不失现代感的独特风格。
        </p>
        <p className="text-gray-300">
          梅花象征坚韧与高洁，古琴代表文化传承与内在修养，书法展现东方美学的精髓。这些元素在我们的设计中得到了巧妙的融合与表达。
        </p>
        <div className="pt-4">
          <motion.button
            className="px-6 py-2 rounded-md bg-gradient-to-r from-pink-500 to-pink-600 text-white font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            了解更多设计理念
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-2 gap-4"
      >
        <div className="aspect-[3/4] rounded-lg overflow-hidden">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E5%8F%A4%E5%85%B8%E5%BA%AD%E9%99%A2%E4%B8%89%E7%BB%B4%E7%AB%8B%E4%BD%93%E5%9C%BA%E6%99%AF%EF%BC%8C%E7%BA%A2%E7%99%BD%E5%8F%8C%E8%89%B2%E6%A2%85%E8%8A%B1%E6%A0%91%E7%BB%BD%E6%94%BE%E7%AB%8B%E4%BD%93%E6%B5%AE%E9%9B%95%E6%95%88%E6%9E%9C%EF%BC%8C%E7%9F%B3%E6%A1%8C%E5%8F%A4%E7%90%B4%E5%BC%A6%E4%B8%9D%E5%88%86%E6%98%8E%EF%BC%8C%E7%83%AB%E9%87%91_%E6%A2%85%E8%8A%B1%E4%B8%89%E5%BC%84_%E4%B9%A6%E6%B3%95%E6%82%AC%E6%B5%AE%E9%80%8F%E5%87%BA%E5%85%89%E6%99%95%EF%BC%8C%E6%B0%B4%E5%A2%A8%E5%B1%B1%E5%B3%A6%E8%83%8C%E6%99%AF%E6%90%AD%E9%85%8D%E7%B2%92%E5%AD%90%E9%9B%BE%E6%95%88%EF%BC%8COctane%E6%B8%B2%E6%9F%9316K%E8%B6%85%E6%B8%85%20%282%29.png-7dLpyIlwOiwB6HjGPpslIhtjzCPrvP.jpeg"
            alt="传统文化元素 - 梅花与古琴"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <div className="aspect-[3/4] rounded-lg overflow-hidden">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3D%E6%B0%B4%E5%A2%A8%E9%A3%8E%E6%A0%BC%E5%BA%AD%E9%99%A2%E5%85%A8%E6%99%AF%EF%BC%8C%E7%99%BD%E6%A2%85%E6%9E%9D%E5%B9%B2%E5%91%88%E7%8E%B0%E9%9B%95%E5%88%BB%E8%B4%A8%E6%84%9F%EF%BC%8C%E6%9C%B1%E7%A0%82%E7%BA%A2%E6%A2%85%E8%8A%B1%E7%93%A3%E9%A3%98%E8%90%BD%E8%BD%A8%E8%BF%B9%E5%8F%AF%E8%A7%81%EF%BC%8C%E6%82%AC%E6%B5%AE%E4%B9%A6%E6%B3%95%E5%AD%97%E9%87%87%E7%94%A8%E9%8E%8F%E9%87%91%E7%AB%8B%E4%BD%93%E5%AD%97%E6%A8%A1%EF%BC%8C%E8%BF%9C%E5%B1%B1%E4%BD%BF%E7%94%A8%E6%99%AF%E6%B7%B1%E6%A8%A1%E7%B3%8A%E5%A4%84%E7%90%86%EF%BC%8C%E8%B6%85%E7%B2%BE%E7%BB%86%E6%AF%9B%E5%8F%91%E7%BA%A7%E7%BB%86%E8%8A%82%E6%B8%B2%E6%9F%93%20%281%29.png-Pqjy5boYEiU5AdxmLfX8Prufl8kZhP.jpeg"
            alt="传统文化元素 - 庭院与梅花"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
      </motion.div>
    </div>
  )
}
