import type { Metadata } from 'next'
import { Skills } from '@/components/sections/skills'
import { SkillsMatrix } from '@/components/sections/skills-matrix'
import { PageCta } from '@/components/sections/page-cta'

export const metadata: Metadata = {
  title: 'Skills',
  description:
    'Connected intelligence toolkit across Python, SQL, Power BI, statistical modeling, databases, and web technologies.',
  alternates: {
    canonical: '/skills',
  },
  openGraph: {
    title: 'Skills — Surjya Sarathi Rout',
    description:
      'Explore the interactive data science, analytics engineering, and business intelligence toolkit.',
    url: '/skills',
    type: 'website',
  },
}

export default function SkillsPage() {
  return (
    <main className="pt-10 md:pt-12">
      <Skills />
      <SkillsMatrix />
      <PageCta
        eyebrow="Proof of Work"
        title="EVERY TOOL TESTED IN PRODUCTION."
        description="See how Python, SQL, Power BI, and statistical modeling come together across six complete case studies."
        primary={{ label: 'Browse Selected Work', href: '/work' }}
        secondary={{ label: 'View Journey', href: '/journey' }}
      />
    </main>
  )
}
