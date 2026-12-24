'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, Compass, Cpu, Mail, User } from 'lucide-react'
import { FadeUp, WordReveal } from '@/components/reveal'
import { SectionHeader } from '@/components/sections/section-header'

const pages = [
  {
    index: '01',
    title: 'Selected Work',
    href: '/work',
    subtitle: 'Six end-to-end case studies',
    description:
      'Real estate intelligence, retail BI suites, climate risk modeling, sports analytics, and IoT systems.',
    icon: Briefcase,
  },
  {
    index: '02',
    title: 'About & Metrics',
    href: '/about',
    subtitle: 'Philosophy & engineering base',
    description:
      'From B.E. Electronics & Communication to turning 100M+ raw data points into clear business decisions.',
    icon: User,
  },
  {
    index: '03',
    title: 'Connected Toolkit',
    href: '/skills',
    subtitle: 'Six specialized domains',
    description:
      'Interactive exploration across Python, SQL, Power BI, statistical modeling, databases, and web dev.',
    icon: Cpu,
  },
  {
    index: '04',
    title: 'Journey',
    href: '/journey',
    subtitle: 'Timeline & milestones',
    description:
      'Education, analytics internship, professional certifications, and independent production systems.',
    icon: Compass,
  },
  {
    index: '05',
    title: 'Contact',
    href: '/contact',
    subtitle: 'Initiate dialogue',
    description:
      'Direct email, quick copy, resume download, LinkedIn, and GitHub for collaborations and roles.',
    icon: Mail,
  },
]

export function HomeDirectory() {
  return (
    <section
      id="explore"
      className="relative mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10 md:py-32"
      aria-labelledby="directory-heading"
    >
      <SectionHeader index="00" label="Directory" right="Navigate by section" />

      <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="directory-heading" className="display text-[clamp(2.4rem,6vw,6rem)] text-ivory">
          <WordReveal as="span" text={'EXPLORE THE\nPORTFOLIO.'} highlight={['PORTFOLIO.']} />
        </h2>
        <FadeUp delay={0.12}>
          <p className="max-w-sm text-base leading-relaxed text-silver">
            Every section lives on its own dedicated page for fast, focused browsing. Choose where
            to begin.
          </p>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pages.map((page, i) => {
          const Icon = page.icon
          return (
            <FadeUp key={page.href} delay={0.05 * i} className={i === 0 ? 'lg:col-span-2' : ''}>
              <Link href={page.href} className="group block h-full">
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(255,90,31,0.55)' }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="relative flex h-full flex-col justify-between border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xs font-semibold text-orange">
                        {page.index}
                      </span>
                      <span className="eyebrow text-[10px]">{page.subtitle}</span>
                    </div>
                    <span className="flex size-9 items-center justify-center border border-ivory/15 bg-obsidian/60 text-silver transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-obsidian">
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <div className="mt-10">
                    <div className="flex items-center gap-3">
                      <Icon className="size-4 text-orange/80" />
                      <h3 className="display text-2xl text-ivory transition-colors group-hover:text-orange md:text-3xl">
                        {page.title}
                      </h3>
                    </div>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-silver md:text-base">
                      {page.description}
                    </p>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-orange transition-transform duration-500 group-hover:scale-x-100" />
                </motion.div>
              </Link>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
