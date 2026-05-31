'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const results = [
  { type: 'forex', title: 'XAUUSD', subtitle: 'Gold Short Setup', pips: '+85 pips', roi: '+4.2%' },
  { type: 'forex', title: 'EURUSD', subtitle: 'Smart Money Long', pips: '+62 pips', roi: '+3.1%' },
  { type: 'crypto', title: 'BTCUSDT', subtitle: 'Momentum Long', pips: '+320 pips', roi: '+5.8%' },
  { type: 'crypto', title: 'ETHUSDT', subtitle: 'Breakout Entry', pips: '+215 pips', roi: '+6.4%' },
  { type: 'forex', title: 'GBPUSD', subtitle: 'Supply Zone Short', pips: '+48 pips', roi: '+2.4%' },
  { type: 'crypto', title: 'SOLUSDT', subtitle: 'Support Bounce', pips: '+180 pips', roi: '+8.2%' },
]

export default function ResultsCarousel() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % results.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  }

  const item = results[current]

  return (
    <section className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,255,136,0.015)] to-transparent" />
      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">
            Real Results
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Winning <span className="text-gradient-forex">Trades</span> in Action
          </h2>
          <p className="text-[rgba(255,255,255,0.5)] text-base md:text-lg max-w-xl mx-auto">
            Every signal is backed by real analysis. Here is a glimpse of what our members capture.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-md mx-auto">
          <div className="relative h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className={`absolute w-full rounded-2xl p-8 border ${
                  item.type === 'forex'
                    ? 'bg-[rgba(0,255,136,0.04)] border-[rgba(0,255,136,0.15)]'
                    : 'bg-[rgba(108,92,231,0.04)] border-[rgba(108,92,231,0.15)]'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${item.type === 'forex' ? 'bg-[#00ff88]' : 'bg-[#6c5ce7]'}`} />
                    <span className="text-[rgba(255,255,255,0.4)] text-xs uppercase tracking-wider font-semibold">
                      {item.type === 'forex' ? 'Forex' : 'Crypto'}
                    </span>
                  </div>
                  <span className="text-[rgba(255,255,255,0.3)] text-xs font-mono">
                    Live Signal
                  </span>
                </div>
                <div className="mb-6">
                  <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">{item.title}</div>
                  <div className="text-[rgba(255,255,255,0.5)] text-sm">{item.subtitle}</div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-[rgba(0,0,0,0.3)]">
                  <div>
                    <div className="text-[rgba(255,255,255,0.3)] text-xs mb-1">Profit</div>
                    <div className="text-[#00ff88] font-bold text-lg">{item.pips}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[rgba(255,255,255,0.3)] text-xs mb-1">ROI</div>
                    <div className="text-[#00ff88] font-bold text-lg">{item.roi}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {results.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-[#00ff88] w-6' : 'bg-[rgba(255,255,255,0.15)]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-16"
        >
          {results.slice(0, 6).map((r, i) => (
            <div
              key={i}
              className={`rounded-xl p-5 border ${
                r.type === 'forex'
                  ? 'bg-[rgba(0,255,136,0.03)] border-[rgba(0,255,136,0.08)]'
                  : 'bg-[rgba(108,92,231,0.03)] border-[rgba(108,92,231,0.08)]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-semibold uppercase tracking-wider ${r.type === 'forex' ? 'text-[#00ff88]' : 'text-[#6c5ce7]'}`}>
                  {r.type === 'forex' ? 'Forex' : 'Crypto'}
                </span>
                <span className="text-[#00ff88] font-bold text-sm">{r.roi}</span>
              </div>
              <div className="text-white font-bold text-lg mb-1">{r.title}</div>
              <div className="text-[rgba(255,255,255,0.4)] text-xs">{r.subtitle} &bull; {r.pips}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
