'use client'
import { motion } from 'framer-motion'
import { CreditCard, CheckCircle, BadgeIndianRupee, Clock } from 'lucide-react'

const banks = [
  { name: 'HDFC Bank', logo: '🏦', color: 'from-blue-600 to-blue-800', emi: '0% EMI up to 18 months', offer: 'No cost EMI on select phones' },
  { name: 'SBI', logo: '🏛️', color: 'from-blue-700 to-indigo-900', emi: '0% EMI up to 12 months', offer: 'Extra 5% cashback' },
  { name: 'ICICI Bank', logo: '🏪', color: 'from-orange-600 to-red-700', emi: '0% EMI up to 24 months', offer: 'Instant approval' },
  { name: 'Axis Bank', logo: '🏢', color: 'from-rose-600 to-rose-900', emi: '0% EMI up to 12 months', offer: 'Special discount on select items' },
  { name: 'Kotak Bank', logo: '🔶', color: 'from-red-600 to-orange-800', emi: 'Low cost EMI', offer: 'Pre-approved offers available' },
  { name: 'Yes Bank', logo: '💜', color: 'from-purple-600 to-purple-900', emi: 'Flexible EMI plans', offer: '10% off on accessories' },
  { name: 'Bajaj Finserv', logo: '🟡', color: 'from-yellow-600 to-yellow-900', emi: 'EMI from ₹999/month', offer: 'No down payment required' },
  { name: 'Home Credit', logo: '🏠', color: 'from-green-600 to-green-900', emi: 'Easy EMI options', offer: 'Minimal documentation' },
]

const emiPlans = [
  { tenure: '3 Months', rate: '0%', minAmount: '₹5,000', badge: 'Popular' },
  { tenure: '6 Months', rate: '0%', minAmount: '₹8,000', badge: 'Most Chosen' },
  { tenure: '9 Months', rate: '0.99%', minAmount: '₹12,000', badge: null },
  { tenure: '12 Months', rate: '0%', minAmount: '₹15,000', badge: 'Best Value' },
  { tenure: '18 Months', rate: '1.99%', minAmount: '₹20,000', badge: null },
  { tenure: '24 Months', rate: '2.5%', minAmount: '₹30,000', badge: null },
]

const benefits = [
  { icon: CheckCircle, text: 'No cost EMI on select products' },
  { icon: CreditCard, text: 'All major bank cards accepted' },
  { icon: BadgeIndianRupee, text: 'Zero down payment options' },
  { icon: Clock, text: 'Instant approval in 2 minutes' },
]

export default function EMI() {
  return (
    <section id="emi" className="py-24 bg-[#0A0A0F] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full"
          style={{ background: 'rgba(255,107,0,0.05)', filter: 'blur(100px)' }} />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'rgba(255,184,0,0.05)', filter: 'blur(80px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full mb-4">
            <CreditCard className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">Easy Finance</span>
          </div>
          <h2 className="font-display text-6xl md:text-7xl text-white tracking-wide">
            EMI <span className="text-gradient">OPTIONS</span>
          </h2>
          <p className="text-gray-500 mt-3 text-lg">Buy now, pay in easy monthly installments</p>
        </motion.div>

        {/* Benefits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {benefits.map(({ icon: Icon, text }, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 p-5 border border-white/5 rounded-2xl text-center"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                <Icon className="w-6 h-6 text-orange-400" />
              </div>
              <span className="text-gray-300 text-sm font-medium">{text}</span>
            </motion.div>
          ))}
        </div>

        {/* EMI Plans */}
        <div className="mb-16">
          <h3 className="text-white font-bold text-2xl mb-6 text-center">EMI Tenure Plans</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {emiPlans.map((plan, i) => (
              <motion.div
                key={plan.tenure}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className={`relative p-5 rounded-2xl border text-center ${
                  plan.badge
                    ? 'border-orange-500/30'
                    : 'border-white/5'
                }`}
                style={{
                  background: plan.badge
                    ? 'linear-gradient(to bottom,rgba(255,107,0,0.1),rgba(120,40,0,0.1))'
                    : 'rgba(255,255,255,0.03)',
                }}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}
                <div className="font-display text-3xl text-gradient">{plan.rate}</div>
                <div className="text-gray-400 text-xs mb-2">Interest Rate</div>
                <div className="text-white font-semibold text-sm">{plan.tenure}</div>
                <div className="text-gray-600 text-xs mt-1">Min: {plan.minAmount}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bank Cards */}
        <h3 className="text-white font-bold text-2xl mb-6 text-center">Partner Banks & NBFCs</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {banks.map((bank, i) => (
            <motion.div
              key={bank.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`bg-gradient-to-br ${bank.color} p-0.5 rounded-2xl`}
            >
              <div className="bg-[#0E0E18] rounded-2xl p-5 h-full">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{bank.logo}</span>
                  <div>
                    <div className="text-white font-bold text-sm">{bank.name}</div>
                    <div className="text-orange-400 text-xs font-semibold">{bank.emi}</div>
                  </div>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{bank.offer}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-gray-600 text-sm">
            * EMI eligibility subject to bank approval. T&C apply. Visit store or call us for more details.
          </p>
          <a href="#contact"
            className="inline-flex items-center gap-2 mt-4 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 transition-all">
            Apply for EMI Today →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
