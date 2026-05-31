'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const links = {
  telegram: 'https://t.me/BULLBYTES67',
  whatsapp: 'https://chat.whatsapp.com/JlZuhCxn0pBEA5aCVE766U',
}

const features = [
  { icon: '📊', title: 'Forex Signals', desc: 'Daily trade setups on major pairs, gold, and indices with precise entry, SL, and TP levels.' },
  { icon: '🥇', title: 'Gold / XAUUSD', desc: 'Specialised gold analysis and signals. Our edge in precious metals is unmatched.' },
  { icon: '🧠', title: 'Smart Money Concepts', desc: 'Institutional-grade analysis using liquidity, order blocks, and market structure.' },
  { icon: '🔍', title: 'Market Analysis', desc: 'Daily and weekly market reviews covering fundamentals, technicals, and sentiment.' },
  { icon: '📈', title: 'Trade Management', desc: 'Active guidance on trade management — partials, breakeven, and scaling.' },
  { icon: '💬', title: 'Community Chat', desc: 'Discuss setups, share ideas, and learn from experienced traders in real-time.' },
]

const tradeExamples = [
  { pair: 'XAUUSD', type: 'Long', entry: '4576', tp: '4592', sl: '4570', result: '+160 pips', win: true },
  { pair: 'XAUUSD', type: 'Long', entry: '4560', tp: '4582', sl: '4548', result: '+220 pips', win: true },
  { pair: 'XAUUSD', type: 'Short', entry: '4588', tp: '4565', sl: '4600', result: '+230 pips', win: true },
  { pair: 'XAUUSD', type: 'Long', entry: '4555', tp: '4580', sl: '4542', result: '+250 pips', win: true },
]

export default function BullBytesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-[72px] md:pt-[80px]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[rgba(0,255,136,0.03)] to-[#050505]" />
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[#00ff88] opacity-[0.04] blur-[150px]" />
          <div className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,255,136,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.2) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
        </div>
        <div className="container-premium relative z-10 py-20">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,255,136,0.08)] border border-[rgba(0,255,136,0.15)] mb-8">
              <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
              <span className="text-[#00ff88] text-xs font-semibold uppercase tracking-wider">Free Forex Signals Community</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-6">
              <span className="text-white">Trade Forex with</span>
              <br />
              <span className="text-gradient-forex">Institutional Edge</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg md:text-xl text-[rgba(255,255,255,0.6)] max-w-xl mb-10 leading-relaxed">
              Free daily Forex signals, Gold/XAUUSD analysis, Smart Money concepts, and a community of serious traders — all completely free.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-4">
              <a href={links.telegram} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-[#050505] font-bold rounded-xl hover:shadow-[0_0_40px_rgba(0,255,136,0.3)] transition-all duration-300 hover:translate-y-[-2px]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                Join Telegram
              </a>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 border border-[rgba(0,255,136,0.25)] text-[#00ff88] font-bold rounded-xl hover:bg-[rgba(0,255,136,0.08)] transition-all duration-300 hover:translate-y-[-2px]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Join WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding">
        <div className="container-premium">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">What You Get</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">Everything a <span className="text-gradient-forex">Forex Trader</span> Needs</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl p-6 md:p-8 bg-[rgba(255,255,255,0.02)] border border-[rgba(0,255,136,0.08)] hover:border-[rgba(0,255,136,0.25)] transition-all duration-500"
              >
                <span className="text-3xl mb-4 block">{f.icon}</span>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-[rgba(255,255,255,0.5)] text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trade Examples */}
      <section className="section-padding bg-gradient-to-b from-transparent via-[rgba(0,255,136,0.015)] to-transparent">
        <div className="container-premium">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">Recent Trades</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">Real <span className="text-gradient-forex">Winning</span> Signals</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {tradeExamples.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-6 bg-[rgba(0,255,136,0.03)] border border-[rgba(0,255,136,0.1)]"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[rgba(0,255,136,0.1)] flex items-center justify-center text-[#00ff88] font-extrabold">{t.pair.slice(0, 2)}</div>
                    <div>
                      <div className="text-white font-bold">{t.pair}</div>
                      <div className="text-[rgba(255,255,255,0.4)] text-xs">{t.type} &bull; Entry {t.entry}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#00ff88] font-bold">{t.result}</div>
                    <div className="text-[rgba(255,255,255,0.3)] text-xs">TP {t.tp}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[rgba(0,255,136,0.08)] text-[#00ff88] text-xs font-semibold">Entry: {t.entry}</span>
                  <span className="px-2.5 py-1 rounded-md bg-[rgba(0,255,136,0.08)] text-[#00ff88] text-xs font-semibold">TP: {t.tp}</span>
                  <span className="px-2.5 py-1 rounded-md bg-[rgba(255,51,102,0.08)] text-[#ff3366] text-xs font-semibold">SL: {t.sl}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center">
        <div className="container-premium">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Start Getting <span className="text-gradient-forex">Free Signals</span></h2>
            <p className="text-[rgba(255,255,255,0.5)] text-lg max-w-lg mx-auto mb-10">Join thousands of traders receiving premium Forex signals daily.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href={links.telegram} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-[#050505] font-bold rounded-xl hover:shadow-[0_0_40px_rgba(0,255,136,0.3)] transition-all duration-300 hover:translate-y-[-2px]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                Join Telegram
              </a>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 border border-[rgba(0,255,136,0.25)] text-[#00ff88] font-bold rounded-xl hover:bg-[rgba(0,255,136,0.08)] transition-all duration-300 hover:translate-y-[-2px]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Join WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
