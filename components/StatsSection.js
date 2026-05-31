'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 2500, suffix: '+', label: 'Active Members', icon: '👥' },
  { value: 6, suffix: '', label: 'Daily Signals', icon: '📊', prefix: '5-' },
  { value: 92, suffix: '%', label: 'Accuracy Rate', icon: '🎯' },
  { value: 100, suffix: '+', label: 'Market Updates', icon: '📈' },
  { value: 15000, suffix: '+', label: 'Winning Trades', icon: '🏆' },
]

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const display = isInView ? value : 0

  return (
    <span ref={ref} className="text-3xl md:text-4xl lg:text-5xl font-extrabold">
      {display.toLocaleString()}{suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,255,136,0.02)] to-transparent" />
      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">
            Trusted by Thousands
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Built on <span className="text-gradient-forex">Results</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl p-6 md:p-8 text-center bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(0,255,136,0.2)] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,255,136,0.03)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <span className="text-2xl md:text-3xl mb-3 block">{stat.icon}</span>
                <div className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#00cc6a] mb-1">
                  {stat.prefix ? (
                    <span className="text-3xl md:text-4xl lg:text-5xl font-extrabold">{stat.prefix}{stat.value}</span>
                  ) : (
                    <Counter value={stat.value} suffix={stat.suffix} />
                  )}
                </div>
                <p className="text-[rgba(255,255,255,0.5)] text-xs md:text-sm font-medium">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
