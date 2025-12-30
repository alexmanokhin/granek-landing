'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 border-b border-border">
        <div className="font-mono text-sm">+</div>
        <div className="flex items-center gap-8 font-mono text-xs">
          <a href="#services" className="text-muted hover:text-foreground transition-colors">SERVICES</a>
          <a href="#results" className="text-muted hover:text-foreground transition-colors">RESULTS</a>
          <a href="#process" className="text-muted hover:text-foreground transition-colors">PROCESS</a>
          <a href="https://cal.com/igor-komarov" target="_blank" rel="noopener noreferrer" className="text-foreground">CONTACT</a>
        </div>
        <svg className="h-6 w-6" viewBox="0 0 100 100" fill="none">
          <path d="M60 5L15 55H40L35 95L85 40H55L60 5Z" fill="#F5A623"/>
          <path d="M60 5L40 55H15L60 5Z" fill="#E8B84A"/>
          <path d="M35 95L55 40H85L35 95Z" fill="#D4940C"/>
        </svg>
      </nav>

      {/* Hero content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs text-muted mb-8"
          >
            B2B OUTBOUND EXCELLENCE
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-8"
          >
            We open doors to C-level clients in fintech, crypto and enterprise.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted max-w-2xl mx-auto mb-12"
          >
            We help founders and sales teams close 6-, 7- and 8-figure B2B deals through precise, high-intent outreach.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            href="https://cal.com/igor-komarov"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-foreground text-background font-mono text-sm px-8 py-4 hover:bg-muted transition-colors"
          >
            BOOK A 20-MIN INTRO
          </motion.a>
        </div>
      </div>
    </section>
  )
}
