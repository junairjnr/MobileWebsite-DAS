// 'use client'
// import { useEffect, useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { ArrowRight } from 'lucide-react'

// const stats = [
//   { label: 'Products', value: '500+' },
//   { label: 'Brands', value: '30+' },
//   { label: 'Customers', value: '10K+' },
//   { label: 'Years', value: '8+' },
// ]

// function Spark({ x, y, color }: { x: number; y: number; color: string }) {
//   return (
//     <motion.div
//       className="absolute w-2 h-2 rounded-full pointer-events-none"
//       style={{ left: '50%', top: '50%', background: color, zIndex: 30 }}
//       initial={{ x: 0, y: 0, scale: 1.5, opacity: 1 }}
//       animate={{ x, y, scale: 0, opacity: 0 }}
//       transition={{ duration: 0.65, ease: 'easeOut' }}
//     />
//   )
// }

// export default function Hero() {
//   const [assembled, setAssembled] = useState(false)
//   const [sparks, setSparks] = useState<{ x: number; y: number; color: string; id: number }[]>([])

//   const assemble = () => {
//     if (assembled) return
//     setAssembled(true)
//     setTimeout(() => {
//       const newSparks = Array.from({ length: 22 }, (_, i) => {
//         const angle = (i / 22) * Math.PI * 2
//         const dist = 90 + Math.random() * 70
//         return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, color: i % 2 === 0 ? '#FF6B00' : '#FFB800', id: i }
//       })
//       setSparks(newSparks)
//       setTimeout(() => setSparks([]), 900)
//     }, 7 * 140 + 200)
//   }

//   useEffect(() => {
//     const t = setTimeout(assemble, 1200)
//     const onScroll = () => { if (window.scrollY > 80) assemble() }
//     window.addEventListener('scroll', onScroll, { passive: true })
//     return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll) }
//   }, [assembled])

//   const partSpring = (delay: number) => ({
//     type: 'spring' as const,
//     stiffness: 110,
//     damping: 17,
//     delay,
//   })

//   return (
//     <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#080810] pt-20 pb-16">
//       {/* BG grid + glows */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div
//           className="absolute inset-0 opacity-[0.035]"
//           style={{
//             backgroundImage: 'linear-gradient(#FF6B00 1px,transparent 1px),linear-gradient(90deg,#FF6B00 1px,transparent 1px)',
//             backgroundSize: '60px 60px',
//           }}
//         />
//         <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
//           style={{ background: 'radial-gradient(circle,rgba(255,107,0,0.11) 0%,transparent 70%)' }} />
//         <div className="absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full"
//           style={{ background: 'radial-gradient(circle,rgba(255,184,0,0.07) 0%,transparent 70%)' }} />
//       </div>

//       {/* Hero text */}
//       <div className="relative z-10 text-center mb-14 px-4">
//         <motion.div
//           initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
//           className="inline-flex items-center gap-2 px-5 py-5 p-2 m-3 mb-6 bg-orange-500/10 border border-orange-500/30 rounded-full"
//         >
//           <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
//           <span className="text-orange-400 text-sm font-medium tracking-wide p-2">Wholesale & Retail Mobile Store</span>
//         </motion.div>

//         <motion.h1
//           initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
//           className="font-display text-8xl sm:text-9xl leading-none tracking-widest text-white mb-6"
//         >
//           YOUR<br /><span className="text-gradient">PERFECT</span><br />PHONE
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
//           className="text-gray-500 text-lg max-w-lg mx-auto mb-10 leading-relaxed"
//         >
//           Smartphones, chargers, batteries, AirPods & more. Best prices. Genuine products. Easy EMI.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
//           className="flex gap-4 justify-center flex-wrap"
//         >
//           <motion.a
//             href="#products" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
//             className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 text-base hover:shadow-orange-500/50 transition-all"
//           >
//             Shop Now <ArrowRight className="w-5 h-5" />
//           </motion.a>
//           <motion.a
//             href="#emi" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
//             className="flex items-center px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all text-base"
//           >
//             EMI Options
//           </motion.a>
//         </motion.div>
//       </div>

//       {/* Phone Assembly Stage */}
//       <div className="relative z-10" style={{ width: 280, height: 480 }}>
//         {/* Glow ring */}
//         <motion.div
//           className="absolute inset-0 rounded-full pointer-events-none"
//           animate={assembled ? { opacity: 1 } : { opacity: 0 }}
//           transition={{ duration: 1.5 }}
//           style={{ background: 'radial-gradient(ellipse,rgba(255,107,0,0.18) 0%,transparent 65%)', filter: 'blur(20px)', zIndex: 0 }}
//         />

//         {/* Sparks */}
//         <AnimatePresence>
//           {sparks.map(s => <Spark key={s.id} {...s} />)}
//         </AnimatePresence>

//         {/* Speaker */}
//         <motion.div
//           className="absolute rounded-full flex items-center justify-center gap-1"
//           style={{ width: 70, height: 12, left: '50%', top: '50%', marginLeft: -35, marginTop: -212, background: '#0f0f1a', border: '1px solid rgba(255,255,255,0.08)', zIndex: 8 }}
//           initial={{ x: 0, y: -200, opacity: 0 }}
//           animate={assembled ? { x: 0, y: 0, opacity: 1 } : { x: 0, y: -200, opacity: 0 }}
//           transition={partSpring(0.5)}
//         >
//           {[...Array(7)].map((_, i) => (
//             <div key={i} style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
//           ))}
//         </motion.div>

//         {/* Camera Module */}
//         <motion.div
//           className="absolute flex flex-col items-center justify-center gap-1.5 rounded-2xl p-2"
//           style={{ width: 82, height: 82, left: '50%', top: '50%', marginLeft: -232, marginTop: -170, background: 'linear-gradient(135deg,#1a1a2e,#0d0d1a)', border: '1px solid rgba(255,255,255,0.1)', zIndex: 8 }}
//           initial={{ x: -160, y: -130, rotate: -20, opacity: 0 }}
//           animate={assembled ? { x: 0, y: 0, rotate: 0, opacity: 1 } : { x: -160, y: -130, rotate: -20, opacity: 0 }}
//           transition={partSpring(0.15)}
//         >
//           <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%,#223,#000)', border: '2px solid rgba(255,255,255,0.15)', boxShadow: '0 0 0 4px rgba(0,0,0,0.5)' }} />
//           <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%,#334,#000)', border: '1.5px solid rgba(255,255,255,0.1)' }} />
//           <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FFB800', boxShadow: '0 0 8px rgba(255,184,0,0.6)' }} />
//         </motion.div>

//         {/* Chip */}
//         <motion.div
//           className="absolute rounded-xl"
//           style={{ width: 48, height: 48, left: '50%', top: '50%', marginLeft: 190, marginTop: -155, background: 'linear-gradient(135deg,#1a1a2e,#0d0d1a)', border: '1px solid rgba(255,107,0,0.25)', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 4, padding: 8, zIndex: 8 }}
//           initial={{ x: 160, y: -120, rotate: 22, opacity: 0 }}
//           animate={assembled ? { x: 0, y: 0, rotate: 0, opacity: 1 } : { x: 160, y: -120, rotate: 22, opacity: 0 }}
//           transition={partSpring(0.25)}
//         >
//           {[...Array(9)].map((_, i) => (
//             <div key={i} className="rounded-sm" style={{ background: i === 4 ? 'rgba(255,184,0,0.7)' : 'rgba(255,107,0,0.35)' }} />
//           ))}
//         </motion.div>

//         {/* Battery */}
//         <motion.div
//           className="absolute flex items-center justify-center text-xs font-bold rounded-xl"
//           style={{ width: 64, height: 26, left: '50%', top: '50%', marginLeft: 210, marginTop: 55, background: 'linear-gradient(135deg,#1a2a1a,#0d1a0d)', border: '1px solid rgba(100,255,100,0.25)', color: '#4dff88', zIndex: 8 }}
//           initial={{ x: 140, y: 120, rotate: 12, opacity: 0 }}
//           animate={assembled ? { x: 0, y: 0, rotate: 0, opacity: 1 } : { x: 140, y: 120, rotate: 12, opacity: 0 }}
//           transition={partSpring(0.35)}
//         >
//           🔋 98%
//         </motion.div>

//         {/* Side Button */}
//         <motion.div
//           className="absolute rounded-sm"
//           style={{ width: 6, height: 44, left: '50%', top: '50%', marginLeft: 109, marginTop: -30, background: 'linear-gradient(180deg,#2a2a3a,#1a1a2a)', border: '1px solid rgba(255,255,255,0.1)', zIndex: 8 }}
//           initial={{ x: -160, y: 80, opacity: 0 }}
//           animate={assembled ? { x: 0, y: 0, opacity: 1 } : { x: -160, y: 80, opacity: 0 }}
//           transition={partSpring(0.55)}
//         />

//         {/* Phone Frame */}
//         <motion.div
//           className="absolute"
//           style={{ width: 222, height: 452, left: '50%', top: '50%', zIndex: 3 }}
//           initial={{ opacity: 0, scale: 0.82 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.7, delay: 0.1 }}
//         >
//           <div
//             className="w-full h-full rounded-[44px] relative"
//             style={{ background: 'linear-gradient(160deg,#1e1e32,#0d0d1a)', border: '2px solid rgba(255,255,255,0.08)', boxShadow: '0 40px 80px rgba(0,0,0,0.7),inset 0 1px 0 rgba(255,255,255,0.05)', transform: 'translate(-50%,-50%)' }}
//           >
//             {/* Screen */}
//             <motion.div
//               className="absolute rounded-[36px] overflow-hidden"
//               style={{ width: 200, height: 420, left: '50%', top: '50%', transform: 'translate(-50%,-50%)', background: 'linear-gradient(160deg,#0f1020,#080812)', border: '1px solid rgba(255,255,255,0.06)', zIndex: 5 }}
//               initial={{ y: -80, opacity: 0 }}
//               animate={assembled ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
//               transition={partSpring(0)}
//             >
//               <div className="flex flex-col items-center justify-center h-full p-5 gap-3">
//                 <div className="font-display text-xl tracking-widest text-white">
//                   PHONE<span className="text-gradient">ZONE</span>
//                 </div>
//                 <div className="w-full h-px bg-white/5" />
//                 {[
//                   { name: 'iPhone 15 Pro', price: '₹1,29,900' },
//                   { name: 'Samsung S24', price: '₹79,999' },
//                   { name: 'OnePlus 12', price: '₹64,999' },
//                   { name: 'AirPods Pro 2', price: '₹24,900' },
//                 ].map(item => (
//                   <div key={item.name} className="w-full flex justify-between items-center px-3 py-2.5 rounded-xl"
//                     style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
//                     <span className="text-gray-300 text-xs font-medium">{item.name}</span>
//                     <span className="text-orange-400 text-xs font-bold">{item.price}</span>
//                   </div>
//                 ))}
//                 <div className="w-full rounded-xl p-2.5 text-center"
//                   style={{ background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)' }}>
//                   <div className="text-orange-400 text-xs font-semibold">EMI from ₹999/month</div>
//                   <div className="text-gray-600 text-xs mt-0.5">All major banks</div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Notch */}
//             <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', width: 72, height: 22, background: '#0d0d1a', borderRadius: 11, zIndex: 10 }} />
//             {/* Home bar */}
//             <div style={{ position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)', width: 60, height: 4, background: 'rgba(255,255,255,0.12)', borderRadius: 2, zIndex: 10 }} />
//           </div>
//         </motion.div>
//       </div>

//       {/* Stats */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
//         className="relative z-10 flex gap-12 justify-center mt-12 pt-10 border-t border-white/5 w-full max-w-2xl px-4 mt-[50px]"
//       >
//         {stats.map(({ label, value }, i) => (
//           <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.9 + i * 0.1 }} className="text-center">
//             <div className="font-display text-5xl text-gradient">{value}</div>
//             <div className="text-gray-600 text-xs mt-1 uppercase tracking-widest">{label}</div>
//           </motion.div>
//         ))}
//       </motion.div>
//     </section>
//   )
// }
"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const stats = [
  { label: "Products", value: "500+" },
  { label: "Brands", value: "30+" },
  { label: "Customers", value: "10K+" },
  { label: "Years", value: "8+" },
];

function Spark({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full pointer-events-none"
      style={{ left: "50%", top: "50%", background: color, zIndex: 30 }}
      initial={{ x: 0, y: 0, scale: 1.5, opacity: 1 }}
      animate={{ x, y, scale: 0, opacity: 0 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    />
  );
}

export default function Hero() {
  const [assembled, setAssembled] = useState(false);
  const [sparks, setSparks] = useState<
    { x: number; y: number; color: string; id: number }[]
  >([]);

  const assemble = () => {
    if (assembled) return;
    setAssembled(true);
    setTimeout(() => {
      const newSparks = Array.from({ length: 22 }, (_, i) => {
        const angle = (i / 22) * Math.PI * 2;
        const dist = 90 + Math.random() * 70;
        return {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          color: i % 2 === 0 ? "#FF6B00" : "#FFB800",
          id: i,
        };
      });
      setSparks(newSparks);
      setTimeout(() => setSparks([]), 900);
    }, 7 * 140 + 200);
  };

  useEffect(() => {
    const t = setTimeout(assemble, 1200);
    const onScroll = () => {
      if (window.scrollY > 80) assemble();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, [assembled]);

  const partSpring = (delay: number) => ({
    type: "spring" as const,
    stiffness: 110,
    damping: 17,
    delay,
  });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#080810] pt-20 pb-12"
    >
      {/* BG grid + glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#FF6B00 1px,transparent 1px),linear-gradient(90deg,#FF6B00 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle,rgba(255,107,0,0.11) 0%,transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(circle,rgba(255,184,0,0.07) 0%,transparent 70%)",
          }}
        />
      </div>

      {/* Text */}
      <div className="relative z-10 text-center mb-14 px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-5 py-2 mb-6 bg-orange-500/10 border border-orange-500/30 rounded-full"
        >
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
          <span className="text-orange-400 text-sm font-medium tracking-wide">
            Wholesale & Retail Mobile Store
          </span>
        </motion.div>

        
        
        {/* <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="font-display font-bold text-5xl sm:text-9xl leading-none tracking-widest text-white mb-6">
          YOUR<br /><span className="text-gradient">PERFECT</span><br /><span className="text-gradient">DIGITAL</span> PARTNER
        </motion.h1> */}


       {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-display font-bold text-6xl sm:text-7xl md:text-8xl lg:text-[92px] leading-[1.05] tracking-[-2px] text-white mb-6"
        >
          YOUR<br />
          <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
            PERFECT
          </span>{' '}
          <br className="sm:hidden" />
          DIGITAL PARTNER
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-500 text-lg max-w-lg mx-auto mb-10 leading-relaxed"
        >
          Smartphones, chargers, batteries, AirPods & more. Best prices. Genuine
          products. Easy EMI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <motion.a
            href="#products"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 text-base hover:shadow-orange-500/50 transition-all"
          >
            Shop Now <ArrowRight className="w-5 h-5" />
          </motion.a>
          <motion.a
            href="#emi"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all text-base"
          >
            EMI Options
          </motion.a>
        </motion.div>
      </div>

      {/* ── PHONE ASSEMBLY STAGE ── */}
      <div className="w-full flex justify-center overflow-visible px-2 sm:px-0">
        <div className="scale-[0.75] sm:scale-[0.9] md:scale-100 origin-center">
          <div
            className="relative z-10 mx-auto"
            style={{ width: 280, height: 480 }}
          >
            {/* Glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none"
              animate={assembled ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1.5 }}
              style={{
                background:
                  "radial-gradient(ellipse,rgba(255,107,0,0.18) 0%,transparent 65%)",
                filter: "blur(20px)",
                zIndex: 0,
              }}
            />

            {/* Sparks */}
            <AnimatePresence>
              {sparks.map((s) => (
                <Spark key={s.id} {...s} />
              ))}
            </AnimatePresence>

            {/* SPEAKER */}
            <motion.div
              className="absolute rounded-full flex items-center justify-center gap-1"
              style={{
                width: 70,
                height: 12,
                left: "50%",
                top: "50%",
                marginLeft: -35,
                marginTop: -212,
                background: "#0f0f1a",
                border: "1px solid rgba(255,255,255,0.08)",
                zIndex: 8,
              }}
              initial={{ x: 0, y: -200, opacity: 0 }}
              animate={assembled ? { x: 0, y: 0, opacity: 1 } : {}}
              transition={partSpring(0.5)}
            >
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </motion.div>

            {/* CAMERA */}
            <motion.div
              className="absolute flex flex-col items-center justify-center gap-1.5 rounded-2xl p-2"
              style={{
                width: 82,
                height: 82,
                left: "50%",
                top: "50%",
                marginLeft: -232,
                marginTop: -170,
                background: "linear-gradient(135deg,#1a1a2e,#0d0d1a)",
                border: "1px solid rgba(255,255,255,0.1)",
                zIndex: 8,
              }}
              initial={{ x: -160, y: -130, rotate: -20, opacity: 0 }}
              animate={assembled ? { x: 0, y: 0, rotate: 0, opacity: 1 } : {}}
              transition={partSpring(0.15)}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 35% 35%,#223,#000)",
                  border: "2px solid rgba(255,255,255,0.15)",
                  boxShadow: "0 0 0 4px rgba(0,0,0,0.5)",
                }}
              />
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 35% 35%,#334,#000)",
                  border: "1.5px solid rgba(255,255,255,0.1)",
                }}
              />
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#FFB800",
                  boxShadow: "0 0 8px rgba(255,184,0,0.6)",
                }}
              />
            </motion.div>

            {/* CHIP */}
            <motion.div
              className="absolute rounded-xl"
              style={{
                width: 48,
                height: 48,
                left: "50%",
                top: "50%",
                marginLeft: 190,
                marginTop: -155,
                background: "linear-gradient(135deg,#1a1a2e,#0d0d1a)",
                border: "1px solid rgba(255,107,0,0.25)",
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 4,
                padding: 8,
                zIndex: 8,
              }}
              initial={{ x: 160, y: -120, rotate: 22, opacity: 0 }}
              animate={assembled ? { x: 0, y: 0, rotate: 0, opacity: 1 } : {}}
              transition={partSpring(0.25)}
            >
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-sm"
                  style={{
                    background:
                      i === 4 ? "rgba(255,184,0,0.7)" : "rgba(255,107,0,0.35)",
                  }}
                />
              ))}
            </motion.div>

            {/* BATTERY */}
            <motion.div
              className="absolute flex items-center justify-center text-xs font-bold rounded-xl"
              style={{
                width: 64,
                height: 26,
                left: "50%",
                top: "50%",
                marginLeft: 210,
                marginTop: 55,
                background: "linear-gradient(135deg,#1a2a1a,#0d1a0d)",
                border: "1px solid rgba(100,255,100,0.25)",
                color: "#4dff88",
                zIndex: 8,
              }}
              initial={{ x: 140, y: 120, rotate: 12, opacity: 0 }}
              animate={assembled ? { x: 0, y: 0, rotate: 0, opacity: 1 } : {}}
              transition={partSpring(0.35)}
            >
              🔋 98%
            </motion.div>

            {/* BUTTON */}
            <motion.div
              className="absolute rounded-sm"
              style={{
                width: 6,
                height: 44,
                left: "50%",
                top: "50%",
                marginLeft: 109,
                marginTop: -30,
                background: "linear-gradient(180deg,#2a2a3a,#1a1a2a)",
                border: "1px solid rgba(255,255,255,0.1)",
                zIndex: 8,
              }}
              initial={{ x: -160, y: 80, opacity: 0 }}
              animate={assembled ? { x: 0, y: 0, opacity: 1 } : {}}
              transition={partSpring(0.55)}
            />

            {/* PHONE FRAME */}
            <motion.div
              className="absolute"
              style={{
                width: 222,
                height: 452,
                left: "50%",
                top: "50%",
                zIndex: 3,
              }}
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div
                className="w-full h-full rounded-[44px] relative"
                style={{
                  background: "linear-gradient(160deg,#1e1e32,#0d0d1a)",
                  border: "2px solid rgba(255,255,255,0.08)",
                  boxShadow:
                    "0 40px 80px rgba(0,0,0,0.7),inset 0 1px 0 rgba(255,255,255,0.05)",
                  transform: "translate(-50%,-50%)",
                }}
              >
                {/* SCREEN */}
           <motion.div className="absolute rounded-[36px] overflow-hidden"
              style={{ width: 200, height: 420, left: '50%', top: '50%', transform: 'translate(-50%,-50%)', background: 'linear-gradient(160deg,#0f1020,#080812)', border: '1px solid rgba(255,255,255,0.06)', zIndex: 5 }}
              initial={{ y: -80, opacity: 0 }}
              animate={assembled ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
              transition={partSpring(0)}
            >
              <div className="flex flex-col items-center justify-center h-full p-5 gap-3">
                <div className="font-display text-xl tracking-widest text-white">PHONE<span className="text-gradient">ZONE</span></div>
                <div className="w-full h-px bg-white/5" />
                {[
                  { name: 'iPhone 15 Pro', price: '₹1,29,900' },
                  { name: 'Samsung S24', price: '₹79,999' },
                  { name: 'OnePlus 12', price: '₹64,999' },
                  { name: 'AirPods Pro 2', price: '₹24,900' },
                ].map(item => (
                  <div key={item.name} className="w-full flex justify-between items-center px-3 py-2.5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-gray-300 text-xs font-medium">{item.name}</span>
                    <span className="text-orange-400 text-xs font-bold">{item.price}</span>
                  </div>
                ))}
                <div className="w-full rounded-xl p-2.5 text-center"
                  style={{ background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)' }}>
                  <div className="text-orange-400 text-xs font-semibold">EMI from ₹999/month</div>
                  <div className="text-gray-600 text-xs mt-0.5">All major banks</div>
                </div>
              </div>
            </motion.div>

                {/* Notch */}
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 72,
                    height: 22,
                    background: "#0d0d1a",
                    borderRadius: 11,
                    zIndex: 10,
                  }}
                />

                {/* Home bar */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 10,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 60,
                    height: 4,
                    background: "rgba(255,255,255,0.12)",
                    borderRadius: 2,
                    zIndex: 10,
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      {/* Stats */}
      {/* <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
        className="relative z-10 flex gap-12 justify-center mt-10 pt-10 border-t border-white/5 w-full max-w-2xl px-4">
        {stats.map(({ label, value }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.1 }} className="text-center">
            <div className="font-display text-5xl text-gradient">{value}</div>
            <div className="text-gray-600 text-xs mt-1 uppercase tracking-widest">{label}</div>
          </motion.div>
        ))}
      </motion.div> */}

      {/* STATS */}
      {/* <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 flex flex-wrap gap-6 sm:gap-12 justify-center mt-6 sm:mt-10 pt-28 sm:pt-28 border-t border-white/5 w-full max-w-2xl px-4"
      >
        {stats.map(({ label, value }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.1 }}
            className="text-center"
          >
            <div className="font-display text-3xl sm:text-5xl text-gradient">
              {value}
            </div>
            <div className="text-gray-600 text-xs mt-1 uppercase tracking-widest">
              {label}
            </div>
          </motion.div>
        ))}
      </motion.div> */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="relative z-10 mt-20 w-full max-w-4xl px-6"
      >
        <div className="border-t border-white/10 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {stats.map(({ label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.1 }}
              >
                <div className="font-display text-5xl md:text-6xl font-bold bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
                  {value}
                </div>
                <div className="text-gray-500 text-sm mt-2 tracking-widest uppercase">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
