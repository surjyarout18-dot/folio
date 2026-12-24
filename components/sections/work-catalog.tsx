'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react'
import { projects } from '@/lib/data'
import { FadeUp, WordReveal } from '@/components/reveal'
import { SectionHeader } from '@/components/sections/section-header'
import { cn } from '@/lib/utils'

const filters = ['All', 'Python', 'Power BI', 'EDA', 'Statistics', 'IoT'] as const

export function WorkCatalog() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof filters)[number]>('All')

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') return projects
    return projects.filter((p) =>
      p.tags.some((t) => t.toLowerCase() === selectedFilter.toLowerCase())
    )
  }, [selectedFilter])

  return (
    <section
      className="mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10 md:py-32"
      aria-labelledby="catalog-heading"
    >
      <SectionHeader index="04" label="Case Study Index" right="Filter by capability" />

      <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="catalog-heading" className="display text-[clamp(2.2rem,5.5vw,5.5rem)] text-ivory">
          <WordReveal as="span" text={'COMPLETE PROJECT\nBREAKDOWN.'} highlight={['BREAKDOWN.']} />
        </h2>

        <FadeUp delay={0.12} className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = selectedFilter === filter
            return (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={cn(
                  'border px-3.5 py-2 font-display text-[11px] uppercase tracking-[0.18em] transition-colors',
                  active
                    ? 'border-orange bg-orange/15 text-orange'
                    : 'border-ivory/15 bg-card/40 text-silver hover:border-ivory/40 hover:text-ivory'
                )}
              >
                {filter}
              </button>
            )
          })}
        </FadeUp>
      </div>

      <div className="mt-14 space-y-6">
        {filteredProjects.map((project, i) => (
          <FadeUp key={project.slug} delay={0.04 * i}>
            <motion.article
              whileHover={{ borderColor: 'rgba(255,90,31,0.5)' }}
              className="border border-border bg-card/55 p-6 backdrop-blur-sm transition-colors md:p-8"
            >
              <div className="flex flex-col justify-between gap-6 border-b border-border/70 pb-6 lg:flex-row lg:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-semibold text-orange">
                      {project.index}
                    </span>
                    <span className="eyebrow">{project.year}</span>
                  </div>
                  <h3 className="display mt-3 text-3xl text-ivory md:text-4xl">{project.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-silver md:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 bg-ivory px-4 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-orange"
                  >
                    Read Case Study
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-ivory/20 px-4 py-2.5 font-display text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-orange hover:text-orange"
                  >
                    Repository
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <div>
                  <span className="eyebrow text-[10px] text-orange">Problem</span>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{project.problem}</p>
                </div>
                <div>
                  <span className="eyebrow text-[10px] text-orange">Solution</span>
                  <p className="mt-2 text-sm leading-relaxed text-silver">{project.solution}</p>
                </div>
                <div>
                  <span className="eyebrow flex items-center gap-1.5 text-[10px] text-orange">
                    <Sparkles className="size-3" />
                    Key Insights
                  </span>
                  <ul className="mt-2 space-y-2">
                    {project.insights.map((insight) => (
                      <li key={insight} className="border-l border-orange/40 pl-3 text-xs leading-relaxed text-ivory/90">
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border/50 pt-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ivory/10 bg-obsidian/50 px-2.5 py-1 font-display text-[10px] uppercase tracking-wider text-silver"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
