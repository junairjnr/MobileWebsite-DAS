'use client'
import { motion } from 'framer-motion'
import { Award, Users, MapPin, Clock, Phone, ShieldCheck, RefreshCw, CreditCard, Wrench } from 'lucide-react'

const whyUs = [
  { icon: ShieldCheck, title: '100% Genuine Products', desc: 'Every product comes with full manufacturer warranty. No counterfeits, ever guaranteed.', color: 'from-emerald-500/20 to-emerald-900/10', border: 'border-emerald-500/20', iconBg: 'bg-emerald-500/15', iconColor: 'text-emerald-400' },
  { icon: Users, title: 'Wholesale Pricing', desc: 'Best bulk prices for retailers and businesses. Special rates on large quantity orders.', color: 'from-blue-500/20 to-blue-900/10', border: 'border-blue-500/20', iconBg: 'bg-blue-500/15', iconColor: 'text-blue-400' },
  { icon: MapPin, title: 'Walk-in Welcome', desc: 'Hands-on experience with all products before you buy. Our team is always ready to help.', color: 'from-orange-500/20 to-orange-900/10', border: 'border-orange-500/20', iconBg: 'bg-orange-500/15', iconColor: 'text-orange-400' },
  { icon: Wrench, title: 'Repair Services', desc: 'Expert mobile repair for all brands. Screen replacement, battery, software issues and more.', color: 'from-purple-500/20 to-purple-900/10', border: 'border-purple-500/20', iconBg: 'bg-purple-500/15', iconColor: 'text-purple-400' },
  { icon: RefreshCw, title: 'Exchange Offers', desc: 'Get the best value for your old device. Fair prices guaranteed on all exchange deals.', color: 'from-cyan-500/20 to-cyan-900/10', border: 'border-cyan-500/20', iconBg: 'bg-cyan-500/15', iconColor: 'text-cyan-400' },
  { icon: CreditCard, title: 'Easy EMI Plans', desc: '0% EMI available on all major bank cards. Minimal documentation, instant approval.', color: 'from-amber-500/20 to-amber-900/10', border: 'border-amber-500/20', iconBg: 'bg-amber-500/15', iconColor: 'text-amber-400' },
]

const services = [
  { emoji: '📱', label: 'Wholesale Available' },
  { emoji: '🔧', label: 'Repair Services' },
  { emoji: '🔄', label: 'Exchange Offers' },
  { emoji: '💳', label: 'Easy EMI' },
  { emoji: '✅', label: 'Genuine Products' },
  { emoji: '🚀', label: 'After-Sales Support' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#080810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 bg-orange-500/10 border border-orange-500/30 rounded-full">
            <Award className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">About PhoneZone</span>
          </div>
          <h2 className="font-display text-6xl md:text-7xl text-white tracking-wide">
            YOUR TRUSTED<br /><span className="text-gradient">MOBILE PARTNER</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto leading-relaxed">
            Over 8 years of serving customers across Malappuram with the best phones, accessories, and support — wholesale and retail.
          </p>
        </motion.div>

        {/* Main layout */}
        <div className="grid lg:grid-cols-5 gap-8 mb-12">

          {/* Left: Store card + description */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-6">

            {/* Store card */}
            <div className="rounded-3xl overflow-hidden border border-orange-500/20 relative"
              style={{ background: 'linear-gradient(135deg,rgba(255,107,0,0.08),rgba(255,184,0,0.04))' }}>
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle,rgba(255,107,0,0.15),transparent 70%)', filter: 'blur(20px)' }} />
              <div className="p-7 relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 text-sm font-semibold">Open Now</span>
                </div>
                <div className="font-display text-3xl tracking-widest text-white mb-1">
                  PHONE<span className="text-gradient">ZONE</span>
                </div>
                <div className="flex items-start gap-2 text-gray-500 text-sm mb-5">
                  <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                  Market Road, Kondotty, Malappuram, Kerala
                </div>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <Clock className="w-4 h-4 text-orange-400 mb-1.5" />
                    <div className="text-white font-semibold text-xs">Mon – Sat</div>
                    <div className="text-gray-500 text-xs">9:00 AM – 9:00 PM</div>
                  </div>
                  <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <Clock className="w-4 h-4 text-orange-400 mb-1.5" />
                    <div className="text-white font-semibold text-xs">Sunday</div>
                    <div className="text-gray-500 text-xs">10:00 AM – 7:00 PM</div>
                  </div>
                </div>
                <a href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl text-sm shadow-lg shadow-orange-500/25">
                  <Phone className="w-4 h-4" /> +91 98765 43210
                </a>
              </div>
            </div>

            {/* Description */}
            <div className="p-6 rounded-3xl" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <p className="text-gray-400 leading-relaxed text-sm mb-4">
                PhoneZone is your one-stop destination for all mobile needs — from the latest smartphones to every accessory imaginable. Whether you're a customer or a retailer stocking up your shop, we've got you covered.
              </p>
              <div className="grid grid-cols-3 gap-2">
                {services.map(s => (
                  <div key={s.label} className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <span className="text-xl">{s.emoji}</span>
                    <span className="text-gray-400 text-xs leading-tight">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Why Us grid */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyUs.map(({ icon: Icon, title, desc, color, border, iconBg, iconColor }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`p-6 rounded-2xl border bg-gradient-to-br ${color} ${border} group transition-all`}
              >
                <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/5"
        >
          {[
            { val: '500+', label: 'Products Available', icon: '📦' },
            { val: '30+', label: 'Trusted Brands', icon: '🏷️' },
            { val: '10,000+', label: 'Happy Customers', icon: '😊' },
            { val: '8+', label: 'Years in Business', icon: '🏆' },
          ].map(({ val, label, icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-5 rounded-2xl"
              style={{ background: 'rgba(255,107,0,0.04)', border: '1px solid rgba(255,107,0,0.12)' }}
            >
              <span className="text-3xl flex-shrink-0">{icon}</span>
              <div>
                <div className="font-display text-3xl text-gradient leading-none">{val}</div>
                <div className="text-gray-600 text-xs mt-0.5">{label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
