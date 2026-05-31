'use client'

import { motion } from 'framer-motion'

const gamingWhatsApp = 'https://chat.whatsapp.com/JyYFmB8C6VJFrsP5Rm9Fm5'

const games = [
  { name: 'Valorant', icon: '🔫', color: '#ff4655' },
  { name: 'PUBG', icon: '🪂', color: '#f5a623' },
  { name: 'Call of Duty', icon: '💀', color: '#c0a060' },
  { name: 'Fortnite', icon: '⚡', color: '#9333ea' },
  { name: 'GTA V', icon: '🚗', color: '#22c55e' },
  { name: 'Minecraft', icon: '⛏️', color: '#4ade80' },
  { name: 'FIFA', icon: '⚽', color: '#2563eb' },
  { name: 'CS2', icon: '🎯', color: '#f59e0b' },
]

const offers = [
  { icon: '🎮', title: 'Active Gaming Community', desc: 'Connect with thousands of gamers across all platforms and skill levels.' },
  { icon: '🏆', title: 'Tournaments & Scrims', desc: 'Compete in regular tournaments, scrims, and ranked events with prizes.' },
  { icon: '👥', title: 'Team Recruitment', desc: 'Find your squad. Recruit teammates for ranked, competitive, and casual play.' },
  { icon: '📰', title: 'Gaming News & Updates', desc: 'Stay informed with the latest gaming news, patches, and meta shifts.' },
  { icon: '🎤', title: 'Voice Chats & Squad Play', desc: 'Active voice channels for coordination, strategy, and social gaming.' },
  { icon: '🎁', title: 'Giveaways & Events', desc: 'Exclusive giveaways, in-game rewards, and community events every week.' },
]

export default function GamingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-[72px] md:pt-[80px]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[rgba(255,0,64,0.03)] to-[#050505]" />
          {/* RGB Grid */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,0,64,0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
          {/* Glow orbs */}
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-[#ff0040] opacity-[0.04] blur-[150px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[#a855f7] opacity-[0.04] blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#00d4ff] opacity-[0.03] blur-[120px]" />
          {/* Scanline */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)',
            }}
          />
        </div>

        <div className="container-premium relative z-10 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,0,64,0.08)] border border-[rgba(255,0,64,0.15)] mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#ff0040] animate-pulse" />
              <span className="text-[#ff0040] text-xs font-semibold uppercase tracking-wider">Bull Bytes Gaming</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] mb-6"
            >
              <span className="text-white">ENTER THE</span>
              <br />
              <span className="text-gradient-gaming">NEXT LEVEL</span>
              <br />
              <span className="text-white">OF GAMING</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-[rgba(255,255,255,0.6)] max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Join the Bull Bytes Gaming Community — where competitive players, casual gamers, squads, and esports enthusiasts connect, play, and dominate together.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <a href={gamingWhatsApp} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-gradient-to-r from-[#ff0040] to-[#a855f7] text-white font-bold text-base md:text-lg rounded-2xl hover:shadow-[0_0_50px_rgba(255,0,64,0.3)] transition-all duration-300 hover:translate-y-[-2px]">
                <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Join Gaming Community
              </a>
              <a href={gamingWhatsApp} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 md:px-10 md:py-5 border border-[rgba(255,0,64,0.3)] text-[#ff0040] font-bold text-base md:text-lg rounded-2xl hover:bg-[rgba(255,0,64,0.08)] transition-all duration-300 hover:translate-y-[-2px]">
                <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Join WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding">
        <div className="container-premium">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">Welcome to</span>
            <h2 className="text-gradient-gaming text-3xl md:text-5xl font-extrabold mb-6">Bull Bytes Gaming Community</h2>
            <p className="text-[rgba(255,255,255,0.55)] text-lg leading-relaxed">
              Your ultimate gaming hub for competitive players, chill gamers, squads, tournaments, and daily action.
              Join a growing community where gamers connect, play smart, level up skills, and dominate together.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-20">
            {[
              { value: '1,000+', label: 'Gamers', icon: '👾' },
              { value: '10+', label: 'Games Supported', icon: '🎮' },
              { value: '24/7', label: 'Active Voice Chats', icon: '🎤' },
              { value: 'Weekly', label: 'Tournaments', icon: '🏆' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl p-5 text-center bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)]"
              >
                <span className="text-2xl mb-2 block">{s.icon}</span>
                <div className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff0040] to-[#a855f7] font-extrabold text-lg">{s.value}</div>
                <div className="text-[rgba(255,255,255,0.4)] text-xs">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section-padding bg-gradient-to-b from-transparent via-[rgba(255,0,64,0.015)] to-transparent">
        <div className="container-premium">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">What We Offer</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">Everything a <span className="text-gradient-gaming">Gamer</span> Needs</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {offers.map((offer, i) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl p-6 md:p-8 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,0,64,0.08)] hover:border-[rgba(255,0,64,0.25)] transition-all duration-500"
              >
                <span className="text-3xl mb-4 block">{offer.icon}</span>
                <h3 className="text-white font-bold text-lg mb-2">{offer.title}</h3>
                <p className="text-[rgba(255,255,255,0.5)] text-sm leading-relaxed">{offer.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Games */}
      <section className="section-padding">
        <div className="container-premium">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="text-[rgba(255,255,255,0.3)] text-xs font-semibold uppercase tracking-[3px] block mb-3">Supported Games</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">Play <span className="text-gradient-gaming">Together</span></h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {games.map((game, i) => (
              <motion.div
                key={game.name}
                initial={{ opacity: 0, y: 20, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="group rounded-2xl p-5 text-center bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] hover:shadow-[0_0_30px_rgba(255,0,64,0.08)] transition-all duration-500 cursor-default"
              >
                <motion.span
                  className="text-4xl mb-3 block"
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  {game.icon}
                </motion.span>
                <h3 className="text-white font-bold text-sm">{game.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center">
        <div className="container-premium">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to <span className="text-gradient-gaming">Dominate?</span>
            </h2>
            <p className="text-[rgba(255,255,255,0.5)] text-lg max-w-lg mx-auto mb-10">
              Join the Bull Bytes Gaming Community today. Free to join, open to all gamers.
            </p>
            <a href={gamingWhatsApp} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-gradient-to-r from-[#ff0040] to-[#a855f7] text-white font-bold text-base md:text-lg rounded-2xl hover:shadow-[0_0_50px_rgba(255,0,64,0.3)] transition-all duration-300 hover:translate-y-[-2px]">
              <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Join Gaming Community
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}
