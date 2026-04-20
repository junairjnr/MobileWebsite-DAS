'use client'
import { Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#050508] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-amber-400 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-2xl tracking-wider text-white">
                PHONE<span className="text-gradient">ZONE</span>
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
              Your trusted mobile shop for wholesale & retail. Genuine products, best prices, easy EMI, and unbeatable after-sales support.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-sm">Open Now · Closes at 9 PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Products', 'New Arrivals', 'EMI Options', 'About Us', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s/g, '')}`}
                    className="text-gray-600 hover:text-orange-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Categories</h4>
            <ul className="space-y-2">
              {['Smartphones', 'Chargers', 'Batteries', 'Screen Guards', 'Earphones', 'AirPods & TWS', 'Cases & Covers', 'Power Banks'].map(cat => (
                <li key={cat}>
                  <a href="#products" className="text-gray-600 hover:text-orange-400 transition-colors text-sm">
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-sm">© 2025 PhoneZone. All rights reserved.</p>
          <p className="text-gray-700 text-sm">Wholesale & Retail Mobile Shop · Parappanangadi, Kerala</p>
        </div>
      </div>
    </footer>
  )
}
