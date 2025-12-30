'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'ONBOARDING',
    duration: '1 WEEK MAX',
    description: 'Align on ICP, messaging, and success metrics.',
  },
  {
    number: '02',
    title: 'DISCOVERY MONTH',
    duration: 'FIRST 30 DAYS',
    description: 'Validate product & bring first qualified leads.',
  },
  {
    number: '03',
    title: 'KPI-BASED PERFORMANCE',
    duration: 'ONGOING',
    description: 'We only scale what works. Transparent metrics.',
  },
  {
    number: '04',
    title: 'OPTIMIZATION',
    duration: 'ALWAYS',
    description: 'Continuous OSINT and messaging tuning.',
  },
]

export default function HowWeWork() {
  return (
    <section id="process" className="py-24 border-t border-border">
      <div className="max-w-4xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-muted mb-16 text-center"
        >
          HOW WE WORK
        </motion.p>

        <div className="space-y-0">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border-b border-border py-8 grid grid-cols-12 gap-4 items-start"
            >
              <div className="col-span-2 md:col-span-1">
                <span className="font-mono text-xs text-muted">{step.number}</span>
              </div>
              <div className="col-span-10 md:col-span-4">
                <h3 className="font-mono text-sm">{step.title}</h3>
              </div>
              <div className="col-span-12 md:col-span-3 md:text-center">
                <span className="font-mono text-xs text-muted">{step.duration}</span>
              </div>
              <div className="col-span-12 md:col-span-4">
                <p className="text-sm text-muted">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
