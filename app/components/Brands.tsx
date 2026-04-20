'use client'
import { motion } from 'framer-motion'

const brands = [
  { name: 'Apple', emoji: '🍎' },
  { name: 'Samsung', emoji: '💎' },
  { name: 'OnePlus', emoji: '🔴' },
  { name: 'Xiaomi', emoji: '🟠' },
  { name: 'Realme', emoji: '🟡' },
  { name: 'Vivo', emoji: '🔵' },
  { name: 'Oppo', emoji: '🟢' },
  { name: 'Google Pixel', emoji: '🔷' },
  { name: 'Nothing', emoji: '⚪' },
  { name: 'boAt', emoji: '🚤' },
  { name: 'Sony', emoji: '🎵' },
  { name: 'JBL', emoji: '🔊' },
  { name: 'Anker', emoji: '⚡' },
  { name: 'Baseus', emoji: '⭕' },
  { name: 'Noise', emoji: '🔔' },
]

export default function Brands() {
  return (
    <section className="py-14 bg-[#080810] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <p className="text-center text-gray-600 text-sm uppercase tracking-widest font-medium">
          Authorized Dealer for All Major Brands
        </p>
      </div>

      <div className="relative flex overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#080810] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#080810] to-transparent z-10" />

        <motion.div
          className="flex gap-6 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex items-center gap-3 px-6 py-3 border border-white/5 rounded-xl flex-shrink-0 hover:border-orange-500/30 transition-colors group"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <span className="text-2xl">{brand.emoji}</span>
              <span className="text-gray-400 font-semibold text-sm group-hover:text-white transition-colors">{brand.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
