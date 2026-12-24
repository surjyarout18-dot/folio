'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { projects, skillCategories } from '@/lib/data'
import { FadeUp, WordReveal } from '@/components/reveal'
import { SectionHeader } from '@/components/sections/section-header'

const categoryDeliverables: Record<string, string[]> = {
  programming: [
    'Automated ETL & data cleaning pipelines in Python',
    'Complex analytical queries using Window Functions & CTEs',
    'Reusable metric definitions and schema normalization',
  ],
  analysis: [
    'Multi-dimensional EDA and outlier detection',
    'Hypothesis testing, z-score normalization & cohort tracking',
    'Time-series resampling and rolling statistical baselines',
  ],
  visualization: [
    'Executive Power BI suites with custom DAX measures',
    'Interactive decomposition trees & target-tracking KPIs',
    'Publication-grade statistical charts and choropleths',
  ],
  database: [
    'Relational star-schema modeling & query optimization in MySQL',
    'Indexing strategies for sub-2s analytical aggregations',
    'Document aggregation pipelines and flexible schemas in MongoDB',
  ],
  tools: [
    'Clean Git branching & reproducible versioned workflows',
    'Narrative-driven, documented Jupyter analysis notebooks',
    'Automated data integrity checks prior to reporting',
  ],
  development: [
    'Semantic HTML & modern responsive CSS layouts',
    'Interactive data-facing front-end experiences in JavaScript',
    'Bridging analytical outputs directly into web interfaces',
  ],
}

export function SkillsMatrix() {
  return (
    <section
      className="mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10 md:py-32"
      aria-labelledby="matrix-heading"
    >
      <SectionHeader index="03" label="Full Matrix" right="Capabilities & real-world proof" />

      <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="matrix-heading" className="display text-[clamp(2.2rem,5.5vw,5.5rem)] text-ivory">
          <WordReveal as="span" text={'PRACTICAL DEPTH\nACROSS SIX DOMAINS.'} highlight={['DEPTH']} />
        </h2>
        <FadeUp delay={0.12}>
          <p className="max-w-sm text-base leading-relaxed text-silver">
            Every skill below is backed by shipped projects — complete with deliverables and direct
            case-study references.
          </p>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, idx) => {
          const deliverables = categoryDeliverables[cat.id] ?? []
          const relatedProjects = projects.filter((p) =>
            p.tags.some((tag) =>
              cat.skills.some((s) => s.name.toLowerCase() === tag.toLowerCase())
            )
          )

          return (
            <FadeUp key={cat.id} delay={0.05 * idx}>
              <motion.div
                whileHover={{ y: -4, borderColor: 'rgba(255,90,31,0.5)' }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                className="flex h-full flex-col justify-between border border-border bg-card/55 p-6 backdrop-blur-sm transition-colors md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-border/70 pb-4">
                    <span className="font-display text-xs font-semibold text-orange">
                      0{idx + 1}
                    </span>
                    <span className="eyebrow text-[10px]">{cat.name}</span>
                  </div>

                  <div className="mt-6 space-y-4">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="border-l border-orange/40 pl-3.5">
                        <h3 className="font-display text-base font-medium text-ivory">
                          {skill.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-silver">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {deliverables.length > 0 && (
                    <div className="mt-6 border-t border-border/60 pt-5">
                      <span className="eyebrow block text-[10px] text-silver">Key Deliverables</span>
                      <ul className="mt-3 space-y-2">
                        {deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-ivory/85">
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-orange" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {relatedProjects.length > 0 && (
                  <div className="mt-6 border-t border-border/60 pt-4">
                    <span className="eyebrow block text-[10px] text-silver">Applied In</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {relatedProjects.slice(0, 3).map((proj) => (
                        <Link
                          key={proj.slug}
                          href={`/projects/${proj.slug}`}
                          className="inline-flex items-center gap-1 border border-ivory/15 bg-obsidian/60 px-2.5 py-1 font-display text-[10px] uppercase tracking-wider text-ivory/90 transition-colors hover:border-orange hover:text-orange"
                        >
                          {proj.title.split(' ').slice(0, 2).join(' ')}
                          <ArrowUpRight className="size-3" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
