'use client'

import { motion } from 'framer-motion'

export default function FinalCTA() {
  return (
    <section id="contact" className="py-32 border-t border-border">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-muted mb-8"
        >
          LET'S TALK
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-medium mb-6"
        >
          Want to reach the right decision-makers?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-muted mb-12"
        >
          Let's plan your next outbound sprint.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://cal.com/igor-komarov"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-foreground text-background font-mono text-sm px-8 py-4 hover:bg-muted transition-colors text-center"
          >
            BOOK INTRO CALL
          </a>
          <a
            href="https://t.me/iam_ik"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto border border-foreground text-foreground font-mono text-sm px-8 py-4 hover:bg-foreground hover:text-background transition-colors text-center"
          >
            MESSAGE ON TELEGRAM
          </a>
        </motion.div>
      </div>
    </section>
  )
}
