'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { FadeUp } from '@/components/reveal'

type PageCtaProps = {
  eyebrow: string
  title: string
  description: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
}

export function PageCta({ eyebrow, title, description, primary, secondary }: PageCtaProps) {
  return (
    <section className="mx-auto max-w-[1600px] border-t border-border px-6 py-20 md:px-10 md:py-28">
      <FadeUp>
        <div className="flex flex-col justify-between gap-10 border border-border bg-card/50 p-8 backdrop-blur-sm md:flex-row md:items-end md:p-12">
          <div className="max-w-xl">
            <span className="eyebrow text-orange">{eyebrow}</span>
            <h2 className="display mt-4 text-3xl text-ivory md:text-5xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-silver">{description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href={primary.href}>
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center gap-3 overflow-hidden bg-ivory px-6 py-4 font-display text-xs font-medium uppercase tracking-[0.2em] text-obsidian"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-orange transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                <span className="relative font-semibold">{primary.label}</span>
                <ArrowRight className="relative size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.span>
            </Link>
            {secondary && (
              <Link href={secondary.href}>
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 border border-ivory/20 px-6 py-4 font-display text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-orange hover:text-orange"
                >
                  {secondary.label}
                </motion.span>
              </Link>
            )}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
