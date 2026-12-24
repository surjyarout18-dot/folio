'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/data'
import { FadeUp, WordReveal } from '@/components/reveal'
import { SectionHeader } from '@/components/sections/section-header'

const featuredSlugs = [
  'mantri-real-estate-intelligence',
  'maven-market-analytics',
  'global-climate-index',
]

export function HomeFeatured() {
  const featured = projects.filter((p) => featuredSlugs.includes(p.slug))

  return (
    <section
      className="relative mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10 md:py-32"
      aria-labelledby="featured-heading"
    >
      <SectionHeader index="01" label="Featured Case Studies" right="Selected highlights" />

      <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="featured-heading" className="display text-[clamp(2.4rem,6vw,5.8rem)] text-ivory">
          <WordReveal as="span" text={'PROBLEMS SOLVED\nWITH DATA.'} highlight={['DATA.']} />
        </h2>
        <FadeUp delay={0.12}>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.2em] text-orange transition-colors hover:text-ivory"
          >
            View all six projects
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {featured.map((project, i) => (
          <FadeUp key={project.slug} delay={0.08 * i}>
            <Link href={`/projects/${project.slug}`} className="group block h-full">
              <motion.article
                whileHover={{ y: -5, borderColor: 'rgba(255,90,31,0.55)' }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                className="flex h-full flex-col overflow-hidden border border-border bg-card/60 backdrop-blur-sm transition-colors"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="bg-obsidian/80 px-2.5 py-1 font-display text-[11px] font-semibold text-orange backdrop-blur-sm">
                      {project.index}
                    </span>
                    <span className="border border-ivory/15 bg-obsidian/80 px-2.5 py-1 font-display text-[10px] uppercase tracking-wider text-ivory/90 backdrop-blur-sm">
                      {project.year}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="display text-2xl text-ivory transition-colors group-hover:text-orange">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver">{project.description}</p>
                    <p className="mt-4 border-l-2 border-orange/50 pl-3 text-xs leading-relaxed text-ivory/80">
                      {project.insights[0]}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="border border-ivory/10 bg-obsidian/50 px-2 py-0.5 font-display text-[10px] uppercase tracking-wider text-silver"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-silver transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange" />
                  </div>
                </div>
              </motion.article>
            </Link>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
