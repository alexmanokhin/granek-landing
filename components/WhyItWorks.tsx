'use client'

import { motion } from 'framer-motion'

const points = [
  "We don't spam — we investigate.",
  "Every target goes through deep OSINT research before first contact.",
  "Each message is crafted for human resonance, not template metrics.",
  "Data + intuition = predictable C-level engagement.",
]

export default function WhyItWorks() {
  return (
    <section className="py-24 border-t border-border">
      <div className="max-w-3xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-muted mb-16 text-center"
        >
          WHY IT WORKS
        </motion.p>

        <div className="space-y-8">
          {points.map((point, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`text-xl md:text-2xl text-center ${index === 0 ? 'font-medium' : 'text-muted'}`}
            >
              {point}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  )
}
