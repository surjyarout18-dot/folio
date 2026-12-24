'use client'

import { motion } from 'framer-motion'
import { BarChart3, Briefcase, Clock, Code2, Globe2, HelpCircle } from 'lucide-react'
import { FadeUp, WordReveal } from '@/components/reveal'
import { SectionHeader } from '@/components/sections/section-header'

const engagements = [
  {
    icon: Briefcase,
    title: 'Full-Time Roles',
    tag: 'Primary',
    description:
      'Data Scientist, Analytics Engineer, or Business Intelligence Analyst roles where modeling, SQL pipelines, and executive storytelling drive product or business decisions.',
  },
  {
    icon: BarChart3,
    title: 'BI & Dashboard Architecture',
    tag: 'Consulting',
    description:
      'End-to-end Power BI data modeling, DAX KPI suites, star-schema cleanup, and automated executive reporting built for fast (<2s) interactive exploration.',
  },
  {
    icon: Code2,
    title: 'EDA & Predictive Modeling',
    tag: 'Project-Based',
    description:
      'Deep exploratory data analysis, customer segmentation, cohort insights, and Python-based statistical or ML modeling with clear, reproducible documentation.',
  },
]

const faqs = [
  {
    icon: Globe2,
    q: 'Where are you based & are you open to remote work?',
    a: 'Based in India and open to full-time on-site, hybrid, or remote opportunities globally.',
  },
  {
    icon: Clock,
    q: 'How quickly do you respond to inquiries?',
    a: 'Email and LinkedIn messages are typically answered within 24 hours.',
  },
  {
    icon: HelpCircle,
    q: 'Can you share code notebooks or dashboard samples?',
    a: 'Yes — public repositories are linked on GitHub and inside each project case study, and walkthroughs can be shared on request.',
  },
]

export function ContactDetails() {
  return (
    <>
      <section
        className="mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10 md:py-32"
        aria-labelledby="engage-heading"
      >
        <SectionHeader index="06" label="Collaboration" right="Ways we can work together" />

        <h2 id="engage-heading" className="display mt-10 text-[clamp(2.2rem,5.5vw,5.5rem)] text-ivory">
          <WordReveal as="span" text={'HOW WE CAN\nCOLLABORATE.'} highlight={['COLLABORATE.']} />
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {engagements.map((item, i) => {
            const Icon = item.icon
            return (
              <FadeUp key={item.title} delay={0.07 * i}>
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(255,90,31,0.5)' }}
                  transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                  className="flex h-full flex-col justify-between border border-border bg-card/55 p-7 backdrop-blur-sm transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon className="size-5 text-orange" />
                      <span className="border border-ivory/15 bg-obsidian/60 px-2.5 py-1 font-display text-[10px] uppercase tracking-wider text-silver">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="display mt-6 text-2xl text-ivory">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver">{item.description}</p>
                  </div>
                </motion.div>
              </FadeUp>
            )
          })}
        </div>
      </section>

      <section
        className="mx-auto max-w-[1600px] border-t border-border px-6 py-20 md:px-10 md:py-28"
        aria-labelledby="faq-heading"
      >
        <SectionHeader index="07" label="FAQ" right="Quick answers" />

        <h2 id="faq-heading" className="display mt-10 text-3xl text-ivory md:text-5xl">
          FREQUENTLY ASKED.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {faqs.map((faq, i) => {
            const Icon = faq.icon
            return (
              <FadeUp key={faq.q} delay={0.06 * i}>
                <div className="h-full border border-border bg-card/40 p-6">
                  <Icon className="size-4 text-orange" />
                  <h3 className="mt-4 font-display text-base font-medium text-ivory">{faq.q}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver">{faq.a}</p>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </section>
    </>
  )
}
