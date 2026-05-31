'use client'

import { motion } from 'framer-motion'

const benefits = [
  { icon: '🆓', title: 'Free Signals', desc: 'Premium Forex and crypto signals at zero cost — always.' },
  { icon: '⚡', title: 'Fast Updates', desc: 'Real-time notifications so you never miss a move.' },
  { icon: '🌱', title: 'Beginner Friendly', desc: 'Clear analysis and education for traders at every level.' },
  { icon: '📊', title: 'Professional Analysis', desc: 'Smart Money Concepts, order flow, and institutional-grade insights.' },
  { icon: '💬', title: 'Active Community', desc: 'Thousands of traders sharing ideas, setups, and strategies 24/7.' },
  { icon: '🔄', title: 'Forex + Crypto', desc: 'Both markets under one ecosystem. Diversify your edge.' },
  { icon: '🔔', title: 'Real-Time Updates', desc: 'Market-moving news and signals delivered instantly to your phone.' },
]

export default function WhyJoinUs() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(255,255,255,0.01)] to-transparent" />
      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">
            Why Join Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Built for <span className="text-gradient-white">Traders</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.5)] text-base md:text-lg max-w-xl mx-auto">
            Everything you need to stay ahead of the markets — completely free.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(0,255,136,0.15)] transition-all duration-500"
            >
              <div className="relative z-10">
                <span className="text-3xl mb-4 block">{b.icon}</span>
                <h3 className="text-white font-bold text-base mb-2">{b.title}</h3>
                <p className="text-[rgba(255,255,255,0.45)] text-sm leading-relaxed">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
