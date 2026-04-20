// 'use client'
// import { useState, useEffect } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { Phone, Menu, X, Search } from 'lucide-react'

// const navLinks = [
//   { name: 'Home', href: '#home' },
//   { name: 'Products', href: '#products' },
//   { name: 'New Arrivals', href: '#arrivals' },
//   { name: 'EMI Options', href: '#emi' },
//   { name: 'About', href: '#about' },
//   { name: 'Contact', href: '#contact' },
// ]

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false)
//   const [mobileOpen, setMobileOpen] = useState(false)

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 30)
//     window.addEventListener('scroll', onScroll)
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -80 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.6, ease: 'easeOut' }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           scrolled
//             ? 'bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-orange-500/20 shadow-lg shadow-orange-500/5'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 md:h-20">

//             {/* Logo */}
//             <motion.a href="#home" className="flex items-center gap-2 group" whileHover={{ scale: 1.03 }}>
//               <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-amber-400 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30">
//                 <Phone className="w-5 h-5 text-white" />
//               </div>
//               <span className="font-display text-2xl tracking-wider text-white">
//                 PHONE<span className="text-gradient">ZONE</span>
//               </span>
//             </motion.a>

//             {/* Desktop Links */}
//             <div className="hidden md:flex items-center gap-8">
//               {navLinks.map((link, i) => (
//                 <motion.a
//                   key={link.name}
//                   href={link.href}
//                   initial={{ opacity: 0, y: -10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.1 * i }}
//                   className="text-sm font-medium tracking-wide text-gray-300 hover:text-orange-400 transition-colors relative group"
//                 >
//                   {link.name}
//                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-400 group-hover:w-full transition-all duration-300" />
//                 </motion.a>
//               ))}
//             </div>

//             {/* Right Icons */}
//             <div className="hidden md:flex items-center gap-3">
//               <motion.button
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="p-2 text-gray-400 hover:text-orange-400 transition-colors"
//               >
//                 <Search className="w-5 h-5" />
//               </motion.button>
//               <motion.a
//                 href="#contact"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="px-5 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all"
//               >
//                 Visit Us
//               </motion.a>
//             </div>

//             {/* Mobile Hamburger */}
//             <button
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className="md:hidden p-2 text-gray-300"
//             >
//               {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </button>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, x: '100%' }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: '100%' }}
//             transition={{ type: 'tween', duration: 0.3 }}
//             className="fixed inset-0 z-40 bg-[#0A0A0F] flex flex-col pt-20 px-8"
//           >
//             {navLinks.map((link, i) => (
//               <motion.a
//                 key={link.name}
//                 href={link.href}
//                 onClick={() => setMobileOpen(false)}
//                 initial={{ opacity: 0, x: 30 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: i * 0.07 }}
//                 className="text-3xl font-display tracking-widest text-white py-4 border-b border-white/5 hover:text-orange-400 transition-colors"
//               >
//                 {link.name}
//               </motion.a>
//             ))}
//             <motion.a
//               href="#contact"
//               onClick={() => setMobileOpen(false)}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.4 }}
//               className="mt-8 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-center text-lg font-semibold rounded-xl"
//             >
//               Visit Us
//             </motion.a>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   )
// }
'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X, ShoppingBag, Search } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Products', href: '#products' },
  { name: 'New Arrivals', href: '#arrivals' },
  { name: 'EMI Options', href: '#emi' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-orange-500/20 shadow-lg shadow-orange-500/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.03 }}
            >
              <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-amber-400 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-2xl tracking-wider text-white">
                PHONE<span className="text-gradient">ZONE</span>
              </span>
            </motion.a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="text-sm font-medium tracking-wide text-gray-300 hover:text-orange-400 transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-400 group-hover:w-full transition-all duration-300" />
                </motion.a>
              ))}
            </div>

            {/* Right Icons */}
            <div className="hidden md:flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 text-gray-400 hover:text-orange-400 transition-colors"
              >
                <Search className="w-5 h-5" />
              </motion.button>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all"
              >
                Visit Us
              </motion.a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-gray-300"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0A0A0F] flex flex-col pt-20 px-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="text-3xl font-display tracking-widest text-white py-4 border-b border-white/5 hover:text-orange-400 transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-center text-lg font-semibold rounded-xl"
            >
              Visit Us
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}