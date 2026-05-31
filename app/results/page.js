'use client'

import { motion } from 'framer-motion'

const results = [
  { type: 'forex', pair: 'XAUUSD', desc: 'Gold Short from resistance', pips: '+300 pips', roi: '+4.2%', date: '2026-05-24' },
  { type: 'forex', pair: 'EURUSD', desc: 'Smart Money long setup', pips: '+260 pips', roi: '+3.1%', date: '2026-05-23' },
  { type: 'crypto', pair: 'BTCUSDT', desc: 'Momentum continuation long', gain: '+5.8%', date: '2026-05-22' },
  { type: 'crypto', pair: 'ETHUSDT', desc: 'Breakout above resistance', gain: '+6.4%', date: '2026-05-21' },
  { type: 'forex', pair: 'GBPUSD', desc: 'Supply zone rejection short', pips: '+240 pips', roi: '+2.4%', date: '2026-05-20' },
  { type: 'crypto', pair: 'SOLUSDT', desc: 'Support bounce long', gain: '+8.2%', date: '2026-05-19' },
  { type: 'forex', pair: 'XAUUSD', desc: 'Gold long from support', pips: '+350 pips', roi: '+2.8%', date: '2026-05-18' },
  { type: 'crypto', pair: 'DOGEUSDT', desc: 'Meme coin momentum play', gain: '+12.5%', date: '2026-05-17' },
  { type: 'forex', pair: 'USDJPY', desc: 'Breakout pullback entry', pips: '+280 pips', roi: '+3.6%', date: '2026-05-16' },
]

export default function ResultsPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-[72px] md:pt-[80px] pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,255,136,0.02)] to-transparent" />
        <div className="container-premium relative z-10 py-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">Results</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4">
              Our <span className="text-gradient-forex">Track Record</span>
            </h1>
            <p className="text-lg text-[rgba(255,255,255,0.5)] max-w-lg">
              Every trade signal is backed by real analysis. Here are some of our recent community wins.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="section-padding pt-0">
        <div className="container-premium">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className={`rounded-2xl p-6 border ${
                  r.type === 'forex'
                    ? 'bg-[rgba(0,255,136,0.03)] border-[rgba(0,255,136,0.1)]'
                    : 'bg-[rgba(108,92,231,0.03)] border-[rgba(108,92,231,0.1)]'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold uppercase tracking-wider ${r.type === 'forex' ? 'text-[#00ff88]' : 'text-[#6c5ce7]'}`}>
                    {r.type === 'forex' ? 'Forex' : 'Crypto'}
                  </span>
                  <span className="text-[rgba(255,255,255,0.3)] text-xs">{r.date}</span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold ${
                    r.type === 'forex' ? 'bg-[rgba(0,255,136,0.1)] text-[#00ff88]' : 'bg-[rgba(108,92,231,0.1)] text-[#6c5ce7]'
                  }`}>
                    {r.pair.slice(0, 2)}
                  </div>
                  <div>
                    <div className="text-white font-bold">{r.pair}</div>
                    <div className="text-[rgba(255,255,255,0.4)] text-xs">{r.desc}</div>
                  </div>
                </div>
                <div className={`flex ${r.type === 'forex' ? 'items-center justify-between' : 'items-center justify-center'} p-3 rounded-xl bg-[rgba(0,0,0,0.3)]`}>
                  {r.type === 'forex' ? (
                    <>
                      <div>
                        <div className="text-[rgba(255,255,255,0.3)] text-[10px] uppercase tracking-wider">Pips</div>
                        <div className="text-[#00ff88] font-bold">{r.pips}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[rgba(255,255,255,0.3)] text-[10px] uppercase tracking-wider">ROI</div>
                        <div className="text-[#00ff88] font-bold">{r.roi}</div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center">
                      <div className="text-[rgba(255,255,255,0.3)] text-[10px] uppercase tracking-wider">Return</div>
                      <div className="text-[#00ff88] font-bold text-lg">{r.gain}</div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
