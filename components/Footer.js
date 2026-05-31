'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const footerLinks = {
  brands: [
    { href: '/bull-bytes', label: 'Bull Bytes' },
    { href: '/web3-insiders', label: 'Web3 Insiders' },
    { href: '/gaming', label: 'Bull Bytes Gaming' },
  ],
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/results', label: 'Results' },
    { href: '/contact', label: 'Contact' },
  ],
  social: [
    { label: 'Telegram (Bull Bytes)', href: 'https://t.me/BULLBYTES67', icon: 'telegram' },
    { label: 'Telegram (Web3)', href: 'https://t.me/web3insiders7', icon: 'telegram' },
    { label: 'Instagram', href: 'https://www.instagram.com/vynoxx.xyz', icon: 'instagram' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(255,255,255,0.05)] bg-[#050505]">
      <div className="container-premium py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-[48px] h-[48px] rounded-[12px] overflow-hidden flex items-center justify-center bg-transparent">
                <img 
                  src="/bull-icon.jpeg" 
                  alt="Bull Bytes Icon" 
                  className="w-full h-full object-contain p-1" 
                />
              </div>
              <span className="text-white font-bold text-base uppercase">
                BULL <span className="text-[#00ff88]">BYTES</span>
              </span>
            </Link>
            <p className="text-[rgba(255,255,255,0.4)] text-sm leading-relaxed max-w-xs">
              Premium Forex &amp; Web3 trading communities. Free signals, market analysis, crypto alpha, and real-time updates.
            </p>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Communities</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.brands.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[rgba(255,255,255,0.5)] hover:text-[#00ff88] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Company</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[rgba(255,255,255,0.5)] hover:text-[#00ff88] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Connect</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="https://t.me/BULLBYTES67"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[rgba(255,255,255,0.5)] hover:text-[#00ff88] text-sm transition-colors duration-200 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                  Bull Bytes Telegram
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/web3insiders7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[rgba(255,255,255,0.5)] hover:text-[#6c5ce7] text-sm transition-colors duration-200 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                  Web3 Insiders Telegram
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/vynoxx.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[rgba(255,255,255,0.5)] hover:text-[#e1306c] text-sm transition-colors duration-200 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[rgba(255,255,255,0.05)]">
        <div className="container-premium py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[rgba(255,255,255,0.3)] text-xs">
            &copy; {new Date().getFullYear()} Bull Bytes. All rights reserved.
          </p>
          <p className="text-[rgba(255,255,255,0.2)] text-xs">
            Forex. Crypto. One Premium Ecosystem.
          </p>
        </div>
      </div>
    </footer>
  )
}
