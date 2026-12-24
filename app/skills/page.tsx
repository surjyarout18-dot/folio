import type { Metadata } from 'next'
import { Skills } from '@/components/sections/skills'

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
    </main>
  )
}
