'use client'
import { motion } from 'framer-motion'
import { Grid3X3 } from 'lucide-react'

const categories = [
  {
    name: 'Smartphones', emoji: '📱', count: '150+ Models',
    brands: ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Realme', 'Vivo', 'Oppo'],
    color: 'from-blue-500/20 to-blue-900/20', border: 'border-blue-500/20', glow: 'bg-blue-500/10',
  },
  {
    name: 'Chargers', emoji: '⚡', count: '80+ Options',
    brands: ['Anker', 'Baseus', 'Apple', 'Samsung', 'OnePlus', 'Boat'],
    color: 'from-yellow-500/20 to-orange-900/20', border: 'border-yellow-500/20', glow: 'bg-yellow-500/10',
  },
  {
    name: 'Batteries', emoji: '🔋', count: '60+ Types',
    brands: ['Vivo', 'Oppo', 'Samsung', 'Xiaomi', 'Realme', 'Nokia'],
    color: 'from-green-500/20 to-green-900/20', border: 'border-green-500/20', glow: 'bg-green-500/10',
  },
  {
    name: 'Screen Guards', emoji: '🛡️', count: '200+ Models',
    brands: ['Tempered Glass', 'Ceramic', 'Matte', 'Privacy', 'UV', 'Full Glue'],
    color: 'from-cyan-500/20 to-cyan-900/20', border: 'border-cyan-500/20', glow: 'bg-cyan-500/10',
  },
  {
    name: 'Earphones & Wired', emoji: '🎵', count: '100+ Items',
    brands: ['JBL', 'Sony', 'boAt', 'Realme', 'OnePlus', 'Samsung'],
    color: 'from-purple-500/20 to-purple-900/20', border: 'border-purple-500/20', glow: 'bg-purple-500/10',
  },
  {
    name: 'AirPods & TWS', emoji: '🎧', count: '50+ Models',
    brands: ['Apple AirPods', 'Samsung Buds', 'Nothing', 'boAt', 'Noise', 'JBL'],
    color: 'from-pink-500/20 to-pink-900/20', border: 'border-pink-500/20', glow: 'bg-pink-500/10',
  },
  {
    name: 'Back Covers & Cases', emoji: '📦', count: '300+ Options',
    brands: ['Silicone', 'Leather', 'Clear', 'Armor', 'Magsafe', 'Wallet'],
    color: 'from-amber-500/20 to-amber-900/20', border: 'border-amber-500/20', glow: 'bg-amber-500/10',
  },
  {
    name: 'Data Cables', emoji: '🔌', count: '70+ Variants',
    brands: ['USB-C', 'Lightning', 'Micro USB', 'Braided', 'Magnetic', 'OTG'],
    color: 'from-red-500/20 to-red-900/20', border: 'border-red-500/20', glow: 'bg-red-500/10',
  },
  {
    name: 'Power Banks', emoji: '🔅', count: '40+ Models',
    brands: ['Anker', 'Xiaomi', 'Ambrane', 'Realme', 'boAt', 'Samsung'],
    color: 'from-teal-500/20 to-teal-900/20', border: 'border-teal-500/20', glow: 'bg-teal-500/10',
  },
]

export default function Products() {
  return (
    <section id="products" className="py-24 bg-[#080810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full mb-4">
            <Grid3X3 className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">All Categories</span>
          </div>
          <h2 className="font-display text-6xl md:text-7xl text-white tracking-wide">
            OUR <span className="text-gradient">PRODUCTS</span>
          </h2>
          <p className="text-gray-500 mt-3 text-lg max-w-2xl mx-auto">
            Everything you need for your mobile life — all under one roof, wholesale & retail
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className={`group relative bg-gradient-to-br ${cat.color} border ${cat.border} rounded-2xl p-6 overflow-hidden cursor-pointer`}
            >
              <div className={`absolute inset-0 ${cat.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl">{cat.emoji}</span>
                  <span className="px-3 py-1 bg-black/30 text-gray-300 text-xs rounded-full border border-white/10">
                    {cat.count}
                  </span>
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{cat.name}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.brands.slice(0, 4).map(b => (
                    <span key={b} className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                      {b}
                    </span>
                  ))}
                  {cat.brands.length > 4 && (
                    <span className="text-xs text-orange-400 bg-orange-500/10 px-2 py-1 rounded-md border border-orange-500/20">
                      +{cat.brands.length - 4} more
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-center gap-2 text-orange-400 text-sm font-semibold group-hover:gap-3 transition-all">
                  <span>View All</span>
                  <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all hover:scale-105">
            Visit Our Store for More →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
