'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const socialStats = [
  { value: 2500, suffix: '+', label: 'Telegram Members', icon: '📱' },
  { value: 5000, suffix: '+', label: 'Instagram Followers', icon: '📸' },
  { value: 50, suffix: '+', label: 'Daily Active Traders', icon: '📊' },
  { value: 92, suffix: '%', label: 'Community Satisfaction', icon: '⭐' },
]

function SocialCounter({ value, suffix }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const display = isInView ? value : 0
  return (
    <span ref={ref} className="text-3xl md:text-4xl font-extrabold">
      {display.toLocaleString()}{suffix}
    </span>
  )
}

export default function SocialPresence() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(108,92,231,0.02)] to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#6c5ce7] opacity-[0.02] blur-[150px]" />
      </div>
      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">
            Social Presence
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Growing <span className="text-gradient-web3">Community</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.5)] text-base md:text-lg max-w-xl mx-auto">
            Join thousands of traders already part of the Bull Bytes ecosystem.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {socialStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)]"
            >
              <span className="text-2xl mb-3 block">{stat.icon}</span>
              <div className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c5ce7] to-[#00d4ff] mb-1">
                <SocialCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[rgba(255,255,255,0.5)] text-xs font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <a
            href="https://www.instagram.com/vynoxx.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#e1306c] to-[#c13584] text-white font-bold text-sm hover:shadow-[0_0_30px_rgba(225,48,108,0.3)] transition-all duration-300 hover:translate-y-[-2px]"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
