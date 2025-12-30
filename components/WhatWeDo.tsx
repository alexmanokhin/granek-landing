'use client'

import { motion } from 'framer-motion'

const services = [
  {
    code: 'OS-01',
    title: 'OSINT Research',
    description: 'Deep open-source intelligence for every lead.',
  },
  {
    code: 'MC-02',
    title: 'Multichannel',
    description: 'Email, LinkedIn, Telegram, WhatsApp, calls, conferences.',
  },
  {
    code: 'MB-03',
    title: 'Meeting Booking',
    description: 'Qualification and scheduling handled.',
  },
  {
    code: 'KP-04',
    title: 'KPI-Driven',
    description: 'Performance-based model. We scale what works.',
  },
]

export default function WhatWeDo() {
  return (
    <section id="services" className="py-24 border-t border-border">
      <div className="px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-muted mb-16 text-center"
        >
          WHAT WE DO
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.code}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background p-8 flex flex-col items-center text-center group hover:bg-gray-50 transition-colors"
            >
              <p className="font-mono text-xs text-muted mb-6">{service.code}</p>
              <h3 className="font-mono text-sm mb-4">{service.title}</h3>
              <p className="text-sm text-muted">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
