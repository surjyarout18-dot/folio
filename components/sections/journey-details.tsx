'use client'

import { motion } from 'framer-motion'
import { Award, BookOpen, Cpu, Target } from 'lucide-react'
import { FadeUp, WordReveal } from '@/components/reveal'
import { SectionHeader } from '@/components/sections/section-header'

const pillars = [
  {
    index: '01',
    icon: Cpu,
    title: 'Electronics & Signal Foundations',
    detail:
      'Studying B.E. Electronics & Communication built intuition for noise filtering, linear systems, probability, and embedded telemetry — skills that directly carry over to IoT anomaly detection and time-series data.',
  },
  {
    index: '02',
    icon: BookOpen,
    title: 'Analytics & BI Specialization',
    detail:
      'Transitioned into structured data modeling: relational star schemas, DAX measures, SQL window functions, and exploratory Python notebooks designed to answer real revenue and operational questions.',
  },
  {
    index: '03',
    icon: Award,
    title: 'Industry & Certification Rigor',
    detail:
      'Applied analytics workflows in an industry internship setting and formalized expertise across Python, SQL, Power BI, and machine learning fundamentals through structured certifications.',
  },
  {
    index: '04',
    icon: Target,
    title: 'Current Focus & Next Horizon',
    detail:
      'Deepening production analytics engineering — automated data quality checks, scalable ETL pipelines, predictive modeling, and interactive web-native intelligence tools.',
  },
]

export function JourneyDetails() {
  return (
    <section
      className="mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10 md:py-32"
      aria-labelledby="pillars-heading"
    >
      <SectionHeader index="05" label="Milestones in Depth" right="What each phase built" />

      <h2 id="pillars-heading" className="display mt-10 text-[clamp(2.2rem,5.5vw,5.5rem)] text-ivory">
        <WordReveal as="span" text={'COMPOUNDING\nCAPABILITY.'} highlight={['CAPABILITY.']} />
      </h2>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {pillars.map((pillar, i) => {
          const Icon = pillar.icon
          return (
            <FadeUp key={pillar.title} delay={0.07 * i}>
              <motion.div
                whileHover={{ y: -4, borderColor: 'rgba(255,90,31,0.5)' }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                className="flex h-full flex-col justify-between border border-border bg-card/55 p-7 backdrop-blur-sm transition-colors md:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold text-orange">{pillar.index}</span>
                  <Icon className="size-5 text-orange/80" />
                </div>
                <div className="mt-8">
                  <h3 className="display text-2xl text-ivory md:text-3xl">{pillar.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-silver">{pillar.detail}</p>
                </div>
              </motion.div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
