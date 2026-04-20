'use client'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, MessageCircle, Mail } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full"
          style={{ background: 'rgba(255,107,0,0.05)', filter: 'blur(100px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full mb-4">
            <MessageCircle className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">Get In Touch</span>
          </div>
          <h2 className="font-display text-6xl md:text-7xl text-white tracking-wide">
            VISIT <span className="text-gradient">US TODAY</span>
          </h2>
          <p className="text-gray-500 mt-3 text-lg">We're here to help. Walk in or reach out anytime.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            {[
              {
                icon: Phone, title: 'Call Us',
                lines: ['+91 98765 43210', '+91 91234 56789'],
                action: { label: 'Call Now', href: 'tel:+919876543210' },
                color: 'text-green-400', bg: 'bg-green-500/10',
              },
              {
                icon: MessageCircle, title: 'WhatsApp',
                lines: ['Chat for quick support', 'Available 9AM – 9PM'],
                action: { label: 'Open WhatsApp', href: 'https://wa.me/919876543210' },
                color: 'text-green-400', bg: 'bg-green-500/10',
              },
              {
                icon: MapPin, title: 'Visit Our Store',
                lines: ['PhoneZone, Market Road,', 'Kondotty, Malappuram, Kerala'],
                action: { label: 'Get Directions', href: 'https://maps.google.com' },
                color: 'text-orange-400', bg: 'bg-orange-500/10',
              },
              {
                icon: Clock, title: 'Store Hours',
                lines: ['Mon – Sat: 9:00 AM – 9:00 PM', 'Sunday: 10:00 AM – 7:00 PM'],
                color: 'text-blue-400', bg: 'bg-blue-500/10',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-5 border border-white/5 rounded-2xl hover:border-white/10 transition-all"
                style={{ background: 'rgba(255,255,255,0.03)' }}
              >
                <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div className="flex-1">
                  <div className="text-white font-semibold mb-1">{item.title}</div>
                  {item.lines.map(line => (
                    <div key={line} className="text-gray-400 text-sm">{line}</div>
                  ))}
                  {item.action && (
                    <a href={item.action.href} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-orange-400 text-sm font-semibold hover:text-orange-300 transition-colors">
                      {item.action.label} →
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="border border-white/5 rounded-2xl p-8"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            <h3 className="text-white font-bold text-2xl mb-2">Send an Enquiry</h3>
            <p className="text-gray-500 text-sm mb-6">Looking for a specific product or bulk pricing? Let us know!</p>

            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Your Name</label>
                <input type="text" placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors text-sm" />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Phone Number</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors text-sm" />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Product / Query</label>
                <input type="text" placeholder="e.g. iPhone 15, Wholesale chargers..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors text-sm" />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1.5 block">Message</label>
                <textarea rows={4} placeholder="Tell us more about what you're looking for..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors text-sm resize-none" />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all"
              >
                Send Enquiry
              </motion.button>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-center gap-4">
              <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-pink-400 transition-colors text-sm">
                @phonezone_official
              </a>
              <span className="text-gray-700">|</span>
              <a href="mailto:info@phonezone.in" className="flex items-center gap-2 text-gray-500 hover:text-orange-400 transition-colors text-sm">
                <Mail className="w-4 h-4" /> info@phonezone.in
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
