'use client'

import { motion } from 'framer-motion'
import { Compass, Layers, LineChart, ShieldCheck, Workflow } from 'lucide-react'
import { FadeUp, WordReveal } from '@/components/reveal'
import { SectionHeader } from '@/components/sections/section-header'

const principles = [
  {
    index: '01',
    title: 'Signal Over Noise',
    icon: LineChart,
    description:
      'Electronics & Communication trained me to separate meaningful signal from background interference. In data science, that means validating distributions, stripping vanity metrics, and surfacing what actually drives outcomes.',
  },
  {
    index: '02',
    title: 'Decision-Ready Models',
    icon: Compass,
    description:
      'An analysis only matters if someone can act on it. Every pipeline, star schema, or predictive model is built around a clear operational question — pricing, absorption, churn, or anomaly thresholds.',
  },
  {
    index: '03',
    title: 'Structured Data Architecture',
    icon: Layers,
    description:
      'Before writing a single chart or model, I design clean relational schemas, normalized dimensions, and documented SQL/Python transformations so metrics stay consistent across teams.',
  },
  {
    index: '04',
    title: 'Reproducible & Auditable',
    icon: ShieldCheck,
    description:
      'Every dataset transformation is versioned, testable, and transparent — combining clean Jupyter notebooks, modular Python scripts, and automated integrity checks.',
  },
]

const workflowSteps = [
  {
    step: '01',
    phase: 'Ingestion & Audit',
    tools: 'Python · SQL · MySQL · MongoDB',
    summary:
      'Profile raw tables and spreadsheets, identify missingness, unit mismatches, duplicate keys, and structural anomalies before modeling.',
  },
  {
    step: '02',
    phase: 'Modeling & Wrangling',
    tools: 'Pandas · NumPy · Star Schemas',
    summary:
      'Normalize entities into tidy fact/dimension models, engineer domain-specific KPIs (absorption velocity, margin %, rolling drift), and validate joins.',
  },
  {
    step: '03',
    phase: 'Statistical Analysis',
    tools: 'EDA · Hypothesis Testing · Z-Score',
    summary:
      'Test correlations, segment customer cohorts, run sensitivity checks on composite indices, and uncover non-obvious drivers behind performance.',
  },
  {
    step: '04',
    phase: 'Executive Delivery',
    tools: 'Power BI · DAX · Matplotlib · Web',
    summary:
      'Translate findings into interactive executive dashboards, drill-down views, and concise narrative recommendations stakeholders can act on immediately.',
  },
]

export function AboutDetails() {
  return (
    <>
      <section
        className="mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10 md:py-32"
        aria-labelledby="principles-heading"
      >
        <SectionHeader index="02" label="Engineering Ethos" right="How I think about data" />

        <h2 id="principles-heading" className="display mt-10 text-[clamp(2.2rem,5.5vw,5.5rem)] text-ivory">
          <WordReveal as="span" text={'PRINCIPLES THAT\nGUIDE THE WORK.'} highlight={['GUIDE']} />
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {principles.map((p, i) => {
            const Icon = p.icon
            return (
              <FadeUp key={p.title} delay={0.07 * i}>
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(255,90,31,0.5)' }}
                  transition={{ type: 'spring', stiffness: 350, damping: 24 }}
                  className="flex h-full flex-col justify-between border border-border bg-card/50 p-7 backdrop-blur-sm transition-colors md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-semibold text-orange">{p.index}</span>
                    <Icon className="size-5 text-orange/80" />
                  </div>
                  <div className="mt-8">
                    <h3 className="display text-2xl text-ivory md:text-3xl">{p.title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-silver">{p.description}</p>
                  </div>
                </motion.div>
              </FadeUp>
            )
          })}
        </div>
      </section>

      <section
        className="mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10 md:py-32"
        aria-labelledby="workflow-heading"
      >
        <SectionHeader index="03" label="Methodology" right="End-to-end delivery" />

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="workflow-heading" className="display text-[clamp(2.2rem,5.5vw,5.5rem)] text-ivory">
            <WordReveal as="span" text={'FROM RAW INPUT\nTO STRATEGY.'} highlight={['STRATEGY.']} />
          </h2>
          <FadeUp delay={0.12}>
            <div className="flex items-center gap-2 border border-ivory/15 bg-card/60 px-4 py-2 font-display text-xs uppercase tracking-[0.18em] text-silver">
              <Workflow className="size-4 text-orange" />
              4-Stage Analytical Pipeline
            </div>
          </FadeUp>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((w, i) => (
            <FadeUp key={w.step} delay={0.07 * i}>
              <div className="group relative flex h-full flex-col justify-between border border-border bg-card/40 p-6 transition-colors hover:border-orange/50">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-orange">{w.step}</span>
                    <span className="size-2 rounded-full bg-orange/60 transition-colors group-hover:bg-orange" />
                  </div>
                  <h3 className="display mt-6 text-2xl text-ivory">{w.phase}</h3>
                  <p className="mt-2 font-display text-[11px] uppercase tracking-[0.16em] text-orange/90">
                    {w.tools}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-silver">{w.summary}</p>
                </div>
                <div className="mt-6 h-px w-full bg-border transition-colors group-hover:bg-orange/40" />
              </div>
            </FadeUp>
          ))}
        </div>
      </section>
    </>
  )
}
