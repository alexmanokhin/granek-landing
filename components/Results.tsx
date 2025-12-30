'use client'

import { motion } from 'framer-motion'

const logos = [
  'WHITEBIT',
  'REVOLUT',
  'TELEGRAM',
  'FIREBLOCKS',
  'METROPOLITAN',
  'SWAPTER',
  'INXY',
  'PASSIMPAY',
  'EVOLVE',
  'RAILSBANK',
]

export default function Results() {
  return (
    <section id="results" className="py-24 border-t border-border">
      <div className="px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-muted mb-8 text-center"
        >
          RESULTS & PROOF
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xl text-center text-muted mb-16 max-w-2xl mx-auto"
        >
          Deals and relationships built with leaders in fintech, crypto and enterprise.
        </motion.p>

        {/* Logo carousel */}
        <div className="relative mb-20 overflow-hidden">
          <div className="flex animate-scroll">
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-12 py-4"
              >
                <span className="font-mono text-xs text-muted whitespace-nowrap">{logo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Case stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto border border-border"
        >
          <div className="p-6 border-b border-border">
            <p className="font-mono text-xs text-muted mb-1">TYPICAL CASE</p>
          </div>

          <div className="p-6 border-b border-border flex justify-between items-center">
            <span className="text-sm text-muted">C-level contacts</span>
            <span className="font-mono text-sm">6 TIER-1</span>
          </div>

          <div className="p-6 border-b border-border flex justify-between items-center">
            <span className="text-sm text-muted">Timeline</span>
            <span className="font-mono text-sm">2 MONTHS</span>
          </div>

          <div className="p-6 border-b border-border flex justify-between items-center">
            <span className="text-sm text-muted">Avg deal size</span>
            <span className="font-mono text-sm">$2M+/YEAR</span>
          </div>

          <div className="p-6">
            <p className="text-sm text-muted italic mb-2">
              "You guys are the only ones who didn't sound like spam."
            </p>
            <p className="font-mono text-xs text-muted">— HEAD OF BIZDEV, TIER-1 FINTECH</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
