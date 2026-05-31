'use client'

import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-[72px] md:pt-[80px] pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(108,92,231,0.02)] to-transparent" />
        <div className="container-premium relative z-10 py-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">About</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4">
              Who We <span className="text-gradient-forex">Are</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding pt-0">
        <div className="container-premium">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">Our Mission</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Democratising <span className="text-gradient-forex">Premium Trading</span> Intelligence
              </h2>
              <div className="space-y-4 text-[rgba(255,255,255,0.55)] leading-relaxed">
                <p>Bull Bytes was built with a clear mission: make professional-grade trading intelligence accessible to everyone.</p>
                <p>We believe that retail traders deserve the same quality of signals, analysis, and community that institutions have enjoyed for decades. Our ecosystem bridges that gap.</p>
                <p>With free Forex signals through <span className="text-[#00ff88] font-semibold">Bull Bytes</span> and crypto alpha through <span className="text-[#6c5ce7] font-semibold">Web3 Insiders</span>, we have built a community of thousands of active traders across the globe.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl p-8 md:p-10 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)]"
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '2,500+', label: 'Community Members', icon: '👥' },
                  { value: '40+', label: 'Countries Reached', icon: '🌍' },
                  { value: '92%', label: 'Signal Accuracy', icon: '🎯' },
                  { value: 'Free', label: 'Always Free to Join', icon: '🆓' },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <span className="text-2xl mb-2 block">{s.icon}</span>
                    <div className="text-[#00ff88] font-extrabold text-xl">{s.value}</div>
                    <div className="text-[rgba(255,255,255,0.4)] text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Two Brands */}
      <section className="section-padding bg-gradient-to-b from-transparent via-[rgba(0,255,136,0.015)] to-transparent">
        <div className="container-premium">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Two Brands. <span className="text-gradient-white">One Ecosystem.</span></h2>
            <p className="text-[rgba(255,255,255,0.5)] text-lg max-w-lg mx-auto">Forex and crypto — each with a dedicated community built for its specific market.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: 'Bull Bytes',
                tag: 'Forex',
                desc: 'Free Forex signals community focused on Gold/XAUUSD, Smart Money Concepts, and professional market analysis. Daily trade setups with precise entries and risk management.',
                color: '#00ff88',
                bg: 'rgba(0,255,136,0.04)',
                border: 'rgba(0,255,136,0.12)',
              },
              {
                name: 'Web3 Insiders',
                tag: 'Crypto',
                desc: 'Free crypto and Web3 community delivering alpha on altcoins, meme coins, airdrops, and emerging narratives. Stay ahead of the curve with daily market intelligence.',
                color: '#6c5ce7',
                bg: 'rgba(108,92,231,0.04)',
                border: 'rgba(108,92,231,0.12)',
              },
            ].map((brand) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl p-8"
                style={{ background: brand.bg, borderColor: brand.border, borderWidth: 1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold"
                    style={{ background: `${brand.color}15`, color: brand.color }}>
                    {brand.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">{brand.name}</div>
                    <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: brand.color }}>{brand.tag}</div>
                  </div>
                </div>
                <p className="text-[rgba(255,255,255,0.55)] leading-relaxed">{brand.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
