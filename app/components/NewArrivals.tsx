'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Zap } from 'lucide-react'

const arrivals = [
  {
    id: 1, name: 'iPhone 15 Pro Max', nameShort: 'iPhone 15\nPro Max',
    brand: 'Apple', price: '₹1,59,900', originalPrice: '₹1,69,900', discount: '6% OFF',
    rating: 4.9, reviews: 248, badge: '🔥 HOT', badgeColor: 'from-orange-500 to-amber-500',
    bgAccent: 'rgba(100,120,255,0.12)', glowColor: 'rgba(100,120,255,0.35)',
    emoji: '📱',
    specs: ['A17 Pro Chip', '48MP Camera', 'Titanium Build', '5G Ready'],
    category: 'Smartphone',
    gradient: 'linear-gradient(135deg,#0d0d1a 0%,#0a0a18 100%)',
  },
  {
    id: 2, name: 'Samsung Galaxy S24 Ultra', nameShort: 'Galaxy S24\nUltra',
    brand: 'Samsung', price: '₹1,29,999', originalPrice: '₹1,44,999', discount: '10% OFF',
    rating: 4.8, reviews: 312, badge: '💎 FLAGSHIP', badgeColor: 'from-blue-600 to-cyan-500',
    bgAccent: 'rgba(30,60,150,0.15)', glowColor: 'rgba(50,100,200,0.4)',
    emoji: '📱',
    specs: ['Snapdragon 8 Gen 3', '200MP Camera', 'S Pen Included', 'AI Features'],
    category: 'Smartphone',
    gradient: 'linear-gradient(135deg,#0a0a18 0%,#080810 100%)',
  },
  {
    id: 3, name: 'Apple AirPods Pro 2', nameShort: 'AirPods\nPro 2',
    brand: 'Apple', price: '₹24,900', originalPrice: '₹26,900', discount: '7% OFF',
    rating: 4.9, reviews: 892, badge: '🏆 BESTSELLER', badgeColor: 'from-emerald-500 to-teal-500',
    bgAccent: 'rgba(0,150,100,0.12)', glowColor: 'rgba(0,200,130,0.35)',
    emoji: '🎧',
    specs: ['Active Noise Cancel', 'H2 Chip', '30hr Battery', 'MagSafe Case'],
    category: 'Earbuds',
    gradient: 'linear-gradient(135deg,#060d0a 0%,#080810 100%)',
  },
  {
    id: 4, name: 'OnePlus 12', nameShort: 'OnePlus 12',
    brand: 'OnePlus', price: '₹64,999', originalPrice: '₹69,999', discount: '7% OFF',
    rating: 4.7, reviews: 445, badge: '📈 TRENDING', badgeColor: 'from-red-500 to-rose-600',
    bgAccent: 'rgba(200,50,0,0.12)', glowColor: 'rgba(255,60,0,0.3)',
    emoji: '📱',
    specs: ['Snapdragon 8 Gen 3', '50MP Hasselblad', '100W Charging', '5400mAh'],
    category: 'Smartphone',
    gradient: 'linear-gradient(135deg,#100808 0%,#080810 100%)',
  },
  {
    id: 5, name: 'Anker 65W GaN Charger', nameShort: 'Anker 65W\nGaN',
    brand: 'Anker', price: '₹2,999', originalPrice: '₹3,499', discount: '14% OFF',
    rating: 4.8, reviews: 1203, badge: '⚡ POPULAR', badgeColor: 'from-yellow-500 to-orange-500',
    bgAccent: 'rgba(200,120,0,0.12)', glowColor: 'rgba(255,180,0,0.3)',
    emoji: '⚡',
    specs: ['65W Fast Charging', '3 USB Ports', 'GaN Technology', 'Compact Design'],
    category: 'Charger',
    gradient: 'linear-gradient(135deg,#100c04 0%,#080810 100%)',
  },
]

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
}

export default function NewArrivals() {
  const [current, setCurrent] = useState(0)
  const [dir, setDir] = useState(1)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startAuto = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setDir(1)
      setCurrent(p => (p + 1) % arrivals.length)
    }, 4000)
  }

  useEffect(() => {
    startAuto()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [])

  const go = (d: number) => {
    setDir(d)
    setCurrent(p => (p + d + arrivals.length) % arrivals.length)
    startAuto()
  }

  const goTo = (i: number) => {
    setDir(i > current ? 1 : -1)
    setCurrent(i)
    startAuto()
  }

  const item = arrivals[current]

  return (
    <section id="arrivals" className="py-24 relative overflow-hidden" style={{ background: '#050508' }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse,rgba(255,107,0,0.06) 0%,transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 bg-orange-500/10 border border-orange-500/30 rounded-full">
            <Zap className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">Fresh Stock</span>
          </div>
          <h2 className="font-display text-6xl md:text-7xl text-white tracking-wide">
            NEW <span className="text-gradient">ARRIVALS</span>
          </h2>
          <p className="text-gray-600 mt-3 text-lg">Latest gadgets, just landed in store</p>
        </motion.div>

        {/* Slider */}
        <div className="relative rounded-[28px] overflow-hidden border border-white/5" style={{ minHeight: 440 }}>
          <AnimatePresence custom={dir} mode="wait">
            <motion.div
              key={current}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0 flex flex-col md:flex-row items-center"
              style={{ background: item.gradient, padding: '56px 64px' }}
            >
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 75% 50%,${item.bgAccent},transparent 60%)` }} />

              {/* Info */}
              <div className="flex-1 relative z-10">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white mb-4 bg-gradient-to-r ${item.badgeColor}`}>
                    {item.badge}
                  </div>
                  <div className="text-gray-500 text-xs font-semibold uppercase tracking-[3px] mb-2">
                    {item.brand} · {item.category}
                  </div>
                  <h3
                    className="font-display text-5xl md:text-6xl text-white tracking-wide leading-none mb-5"
                    style={{ whiteSpace: 'pre-line' }}
                  >
                    {item.nameShort}
                  </h3>

                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(item.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-700'}`} />
                      ))}
                    </div>
                    <span className="text-amber-400 text-sm font-bold">{item.rating}</span>
                    <span className="text-gray-700 text-sm">({item.reviews.toLocaleString()} reviews)</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-7">
                    {item.specs.map(spec => (
                      <div key={spec} className="flex items-center gap-2 text-sm text-gray-400">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#FF6B00' }} />
                        {spec}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-end gap-4 mb-7">
                    <div className="font-display text-5xl text-gradient leading-none">{item.price}</div>
                    <div className="mb-1">
                      <div className="text-gray-700 text-sm line-through">{item.originalPrice}</div>
                      <div className="text-emerald-400 text-sm font-bold">{item.discount}</div>
                    </div>
                  </div>

                  <div className="flex gap-3 flex-wrap">
                    <motion.a href="#contact" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                      className="px-7 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/45 transition-all">
                      Enquire Now
                    </motion.a>
                    <motion.a href="#emi" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                      className="px-7 py-3.5 bg-white/5 border border-white/10 text-white font-semibold rounded-xl text-sm hover:bg-white/10 transition-all">
                      EMI Available
                    </motion.a>
                  </div>
                </motion.div>
              </div>

              {/* Visual */}
              <div className="flex-shrink-0 flex items-center justify-center relative" style={{ width: 280, height: 280 }}>
                <div className="absolute inset-0 rounded-full"
                  style={{ background: `radial-gradient(circle,${item.glowColor} 0%,transparent 65%)`, filter: 'blur(40px)' }} />
                <motion.div
                  key={`emoji-${current}`}
                  initial={{ scale: 0.5, rotate: -15, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
                  className="relative z-10 select-none float-anim"
                  style={{ fontSize: 140, lineHeight: 1 }}
                >
                  {item.emoji}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button onClick={() => go(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all"
            style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={() => go(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all"
            style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots + thumbnails */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {arrivals.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 32 : 10,
                  height: 10,
                  background: i === current ? 'linear-gradient(90deg,#FF6B00,#FFB800)' : 'rgba(255,255,255,0.08)',
                }} />
            ))}
          </div>
          <div className="flex gap-2 items-center">
            {arrivals.map((a, i) => (
              <button key={a.id} onClick={() => goTo(i)}
                className="rounded-xl flex items-center justify-center transition-all duration-300 text-xl"
                style={{
                  width: 42, height: 42,
                  background: i === current ? 'rgba(255,107,0,0.15)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${i === current ? 'rgba(255,107,0,0.4)' : 'rgba(255,255,255,0.06)'}`,
                }}>
                {a.emoji}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
