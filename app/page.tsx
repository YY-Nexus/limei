"use client"
import { ConceptDescription } from "@/components/concept-description"
import { InteractionZone } from "@/components/interaction-zone"
import { motion } from "framer-motion"
import { Shirt, ArrowRight } from "lucide-react"
import { LayoutWrapper } from "./layout-wrapper"
import { LinkHandler } from "@/components/link-handler"
import { PanoramicHero } from "@/components/panoramic-hero"
import { TraditionalGallery } from "@/components/traditional-gallery"
import { CulturalShowcase } from "@/components/cultural-showcase"
import { FavoritesPanel } from "@/components/favorites-panel"

export default function Home() {
  return (
    <LayoutWrapper showLoading={true}>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white relative z-10">
        {/* 360度全景主图 */}
        <PanoramicHero />

        {/* Heritage Section */}
        <section id="heritage" className="py-16 md:py-24 bg-gradient-to-r from-slate-900/90 to-pink-900/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-16 text-pink-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              文化传承
            </motion.h2>
            <TraditionalGallery />
            <div className="mt-16">
              <ConceptDescription />
            </div>
          </div>
        </section>

        {/* Interaction Zone */}
        <section id="interaction" className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-16 text-pink-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              智能交互
            </motion.h2>
            <InteractionZone />
          </div>
        </section>

        {/* VR Experience */}
        <section id="vr" className="py-16 md:py-24 bg-gradient-to-r from-slate-900/90 to-pink-900/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-16 text-pink-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              3D文化体验
            </motion.h2>
            <CulturalShowcase />
          </div>
        </section>

        {/* Fashion Preview Section */}
        <section id="fashion-preview" className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-16 text-pink-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              时尚展示
            </motion.h2>

            <div className="text-center mb-8">
              <p className="text-gray-300 max-w-2xl mx-auto mb-6">
                探索我们精心策划的时尚服饰系列，包括经典红色、活力黄色、清新绿色、优雅白色和柔美粉色系列，
                每一种色彩都代表着不同的风格与个性。
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <LinkHandler href="/fashion">
                  <motion.button
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-lg shadow-lg hover:shadow-pink-500/25 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Shirt className="w-5 h-5 mr-2" />
                    浏览完整时尚展示
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </motion.button>
                </LinkHandler>
              </motion.div>
            </div>

            {/* 时尚预览图片 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
            >
              <div className="aspect-[3/4] rounded-lg overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7901744373037_.pic_hd.jpg-UbpWrTPXzbqi7zqI634HSmocwHn31U.jpeg"
                  alt="白色西装套装"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="aspect-[3/4] rounded-lg overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7881744373035_.pic_hd.jpg-jtE5guGFQJitVO1Nv2O5Pf6ktapMar.jpeg"
                  alt="绿色西装套装"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="aspect-[3/4] rounded-lg overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7941744373041_.pic_hd.jpg-Kj65z44gGG1XNGREkmGBt2yV1soqUo.jpeg"
                  alt="粉色西装套装"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </section>
        <FavoritesPanel />
      </main>
    </LayoutWrapper>
  )
}
