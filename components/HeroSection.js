'use client'

import { motion } from 'framer-motion'

const links = {
  bullBytesTelegram: 'https://t.me/BULLBYTES67',
  bullBytesWhatsApp: 'https://chat.whatsapp.com/JlZuhCxn0pBEA5aCVE766U',
  web3Telegram: 'https://t.me/web3insiders7',
  web3WhatsApp: 'https://whatsapp.com/channel/0029Vb7iaDJ84OmAIBlkfJ0z',
  contactWhatsApp: 'https://wa.me/966571188336',
}

const HeroButton = ({ href, children, variant = 'forex' }) => {
  const baseClass = variant === 'forex'
    ? 'bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-[#050505] hover:shadow-[0_0_40px_rgba(0,255,136,0.3)]'
    : 'bg-gradient-to-r from-[#6c5ce7] to-[#5a4bd1] text-white hover:shadow-[0_0_40px_rgba(108,92,231,0.3)]'

  const outlineClass = variant === 'outline'
    ? 'border border-[rgba(255,255,255,0.2)] text-white hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.4)]'
    : ''

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 md:px-8 md:py-4 rounded-xl font-bold text-sm md:text-base transition-all duration-300 ${variant === 'outline' ? outlineClass : baseClass}`}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  )
}

const stableCandlesticks = [
  { key: 0, left: 18.4, top: 67.8, height: 86, color: '#ff3366', opacity: 0.55 },
  { key: 1, left: 85.9, top: 34.8, height: 38, color: '#00ff88', opacity: 0.68 },
  { key: 2, left: 65.0, top: 22.4, height: 36, color: '#ff3366', opacity: 0.72 },
  { key: 3, left: 5.9, top: 41.6, height: 89, color: '#00ff88', opacity: 0.33 },
  { key: 4, left: 49.6, top: 72.9, height: 67, color: '#ff3366', opacity: 0.59 },
  { key: 5, left: 68.2, top: 88.2, height: 102, color: '#ff3366', opacity: 0.65 },
  { key: 6, left: 90.3, top: 59.3, height: 54, color: '#00ff88', opacity: 0.32 },
  { key: 7, left: 7.8, top: 53.1, height: 57, color: '#ff3366', opacity: 0.63 },
  { key: 8, left: 77.3, top: 78.0, height: 35, color: '#ff3366', opacity: 0.38 },
  { key: 9, left: 1.1, top: 78.5, height: 100, color: '#00ff88', opacity: 0.41 },
  { key: 10, left: 56.0, top: 49.3, height: 109, color: '#ff3366', opacity: 0.32 },
  { key: 11, left: 89.5, top: 32.0, height: 36, color: '#ff3366', opacity: 0.38 },
  { key: 12, left: 54.8, top: 6.8, height: 46, color: '#00ff88', opacity: 0.47 },
  { key: 13, left: 85.2, top: 20.0, height: 73, color: '#ff3366', opacity: 0.64 },
  { key: 14, left: 99.5, top: 73.6, height: 74, color: '#00ff88', opacity: 0.68 },
  { key: 15, left: 72.8, top: 19.4, height: 36, color: '#ff3366', opacity: 0.61 },
  { key: 16, left: 16.9, top: 88.5, height: 39, color: '#00ff88', opacity: 0.37 },
  { key: 17, left: 62.8, top: 86.5, height: 38, color: '#00ff88', opacity: 0.78 },
  { key: 18, left: 30.1, top: 72.6, height: 54, color: '#00ff88', opacity: 0.48 },
  { key: 19, left: 36.7, top: 22.0, height: 88, color: '#ff3366', opacity: 0.66 },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[72px] md:pt-[80px]">
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505]" />
        {/* Neon grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,136,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,136,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#00ff88] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#6c5ce7] opacity-[0.04] blur-[120px]" />
        {/* Candlestick pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          {stableCandlesticks.map((candle) => (
            <div
              key={candle.key}
              className="absolute"
              style={{
                left: `${candle.left}%`,
                top: `${candle.top}%`,
                width: '3px',
                height: `${candle.height}px`,
                background: candle.color,
                borderRadius: '2px',
                opacity: candle.opacity,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container-premium relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,255,136,0.08)] border border-[rgba(0,255,136,0.15)] mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="text-[#00ff88] text-xs font-semibold uppercase tracking-wider">
              Live &bull; 2,500+ Members
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6"
          >
            <span className="text-white">Pakistan’s Elite</span>
            <br />
            <span className="bg-gradient-to-r from-[#00ff88] via-[#00cc6a] to-[#6c5ce7] bg-clip-text text-transparent">
              Web3 & Trading Community
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-[rgba(255,255,255,0.6)] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Crypto signals, market insights, gaming, and exclusive insider access.
          </motion.p>

          {/* CTA Buttons - Bull Bytes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 justify-center mb-3">
              <span className="w-6 h-[2px] bg-gradient-to-r from-transparent to-[#00ff88]" />
              <span className="text-[rgba(255,255,255,0.4)] text-xs font-semibold uppercase tracking-[3px]">
                Bull Bytes — Forex
              </span>
              <span className="w-6 h-[2px] bg-gradient-to-l from-transparent to-[#00ff88]" />
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <HeroButton href={links.bullBytesTelegram} variant="forex">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                Join Bull Bytes Telegram
              </HeroButton>
              <HeroButton href={links.bullBytesWhatsApp} variant="forex">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Join Bull Bytes WhatsApp
              </HeroButton>
            </div>
          </motion.div>

          {/* CTA Buttons - Web3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 justify-center mb-3">
              <span className="w-6 h-[2px] bg-gradient-to-r from-transparent to-[#6c5ce7]" />
              <span className="text-[rgba(255,255,255,0.4)] text-xs font-semibold uppercase tracking-[3px]">
                Web3 Insiders — Crypto
              </span>
              <span className="w-6 h-[2px] bg-gradient-to-l from-transparent to-[#6c5ce7]" />
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <HeroButton href={links.web3Telegram} variant="web3">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                Join Web3 Insiders Telegram
              </HeroButton>
              <HeroButton href={links.web3WhatsApp} variant="web3">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Join Web3 Insiders WhatsApp
              </HeroButton>
            </div>
          </motion.div>

          {/* Contact WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <HeroButton href={links.contactWhatsApp} variant="outline">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Contact on WhatsApp
            </HeroButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[rgba(255,255,255,0.2)] text-[10px] uppercase tracking-[3px] font-semibold">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-[1px] h-8 bg-gradient-to-b from-[#00ff88] to-transparent"
        />
      </motion.div>
    </section>
  )
}
