"use client"

import { motion } from "framer-motion"
import { LayoutWrapper } from "../layout-wrapper"

export default function EncyclopediaLoading() {
  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white relative z-10 pt-20">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            className="h-10 w-48 bg-slate-800/80 rounded-lg mx-auto mb-4"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          />

          <motion.div
            className="h-6 w-96 max-w-full bg-slate-800/60 rounded-lg mx-auto mb-12"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0.2 }}
          />

          <motion.div
            className="max-w-2xl mx-auto mb-12 h-12 bg-slate-800/70 rounded-lg"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0.3 }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <motion.div
                key={index}
                className="bg-slate-800/50 border border-pink-500/20 rounded-lg overflow-hidden h-full"
                animate={{ opacity: [0.6, 0.9, 0.6] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0.1 * index }}
              >
                <div className="aspect-video bg-slate-700/50" />
                <div className="p-4 space-y-4">
                  <div className="h-4 bg-slate-700/60 rounded w-3/4" />
                  <div className="h-4 bg-slate-700/40 rounded w-full" />
                  <div className="h-4 bg-slate-700/40 rounded w-5/6" />
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-3 bg-slate-700/60 rounded w-16" />
                    <div className="h-3 bg-slate-700/60 rounded w-20" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16">
            <div className="h-8 w-40 bg-slate-800/70 rounded-lg mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, index) => (
                <motion.div
                  key={index}
                  className="bg-slate-800/30 border border-pink-500/10 rounded-lg p-4 space-y-3"
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0.15 * index }}
                >
                  <div className="h-3 bg-slate-700/60 rounded w-16" />
                  <div className="h-5 bg-slate-700/70 rounded w-5/6" />
                  <div className="h-4 bg-slate-700/40 rounded w-full" />
                  <div className="h-4 bg-slate-700/40 rounded w-11/12" />
                  <div className="h-4 bg-slate-700/40 rounded w-4/5" />
                  <div className="h-3 bg-slate-700/60 rounded w-24 mt-2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </LayoutWrapper>
  )
}
