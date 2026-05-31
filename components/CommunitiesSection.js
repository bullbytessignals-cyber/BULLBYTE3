'use client'

import { motion } from 'framer-motion'

const links = {
  bullBytesTelegram: 'https://t.me/BULLBYTES67',
  bullBytesWhatsApp: 'https://chat.whatsapp.com/JlZuhCxn0pBEA5aCVE766U',
  web3Telegram: 'https://t.me/web3insiders7',
  web3WhatsApp: 'https://whatsapp.com/channel/0029Vb7iaDJ84OmAIBlkfJ0z',
}

const CommunityCard = ({ brand, theme, features, links, index }) => {
  const isForex = theme === 'forex'
  const accentColor = isForex ? '#00ff88' : '#6c5ce7'
  const gradient = isForex
    ? 'from-[rgba(0,255,136,0.05)] to-[rgba(0,255,136,0.01)]'
    : 'from-[rgba(108,92,231,0.05)] to-[rgba(108,92,231,0.01)]'
  const borderColor = isForex ? 'rgba(0,255,136,0.15)' : 'rgba(108,92,231,0.15)'
  const hoverBorder = isForex ? 'rgba(0,255,136,0.4)' : 'rgba(108,92,231,0.4)'

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-3xl p-8 md:p-12 bg-gradient-to-b ${gradient} border border-[${borderColor}] hover:border-[${hoverBorder}] transition-all duration-500`}
      style={{
        borderColor: `var(--border-color, ${borderColor})`,
        '--border-color': borderColor,
        '--hover-border': hoverBorder,
      }}
    >
      {/* Glow */}
      <div
        className={`absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none`}
        style={{ background: accentColor }}
      />

      <div className="relative z-10">
        {/* Brand header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl font-bold"
            style={{
              background: isForex
                ? 'linear-gradient(135deg, rgba(0,255,136,0.15), rgba(0,255,136,0.05))'
                : 'linear-gradient(135deg, rgba(108,92,231,0.15), rgba(108,92,231,0.05))',
              border: `1px solid ${borderColor}`,
              color: accentColor,
            }}
          >
            {isForex ? 'B' : 'W'}
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              {brand.name}
            </h3>
            <p className="text-xs text-[rgba(255,255,255,0.4)] uppercase tracking-wider font-medium">
              {brand.tagline}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-[rgba(255,255,255,0.6)] text-sm md:text-base leading-relaxed mb-8 max-w-lg">
          {brand.description}
        </p>

        {/* Features */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {features.map((f) => (
            <div key={f} className="flex items-center gap-2.5 text-sm text-[rgba(255,255,255,0.7)]">
              <span style={{ color: accentColor }}>◆</span>
              {f}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3">
          <motion.a
            href={links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              isForex
                ? 'bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-[#050505] hover:shadow-[0_0_30px_rgba(0,255,136,0.3)]'
                : 'bg-gradient-to-r from-[#6c5ce7] to-[#5a4bd1] text-white hover:shadow-[0_0_30px_rgba(108,92,231,0.3)]'
            }`}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
            Telegram
          </motion.a>
          <motion.a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 ${
              isForex
                ? 'border-[rgba(0,255,136,0.25)] text-[#00ff88] hover:bg-[rgba(0,255,136,0.08)] hover:border-[rgba(0,255,136,0.4)]'
                : 'border-[rgba(108,92,231,0.25)] text-[#6c5ce7] hover:bg-[rgba(108,92,231,0.08)] hover:border-[rgba(108,92,231,0.4)]'
            }`}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default function CommunitiesSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(108,92,231,0.02)] to-transparent" />
      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">
            Choose Your Community
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Two Worlds. <span className="text-gradient-white">One Ecosystem.</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.5)] text-base md:text-lg max-w-xl mx-auto">
            Whether you trade Forex or crypto, we have a premium community built for you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <CommunityCard
            index={0}
            theme="forex"
            brand={{
              name: 'Bull Bytes',
              tagline: 'Free Forex Signals Community',
              description: 'Premium Forex signals, Gold/XAUUSD analysis, Smart Money Concepts, and professional market insights — free for every member.',
            }}
            features={['Forex Signals', 'Gold/XAUUSD', 'Smart Money Concepts', 'Market Analysis', 'Free Community']}
            links={{ telegram: links.bullBytesTelegram, whatsapp: links.bullBytesWhatsApp }}
          />
          <CommunityCard
            index={1}
            theme="web3"
            brand={{
              name: 'Web3 Insiders',
              tagline: 'Free Crypto & Web3 Community',
              description: 'Crypto alpha, meme coin calls, airdrop opportunities, and cutting-edge Web3 market intelligence — completely free.',
            }}
            features={['Crypto Alpha', 'Meme Coins', 'Airdrops', 'Web3 Updates', 'Free Community']}
            links={{ telegram: links.web3Telegram, whatsapp: links.web3WhatsApp }}
          />
        </div>
      </div>
    </section>
  )
}
