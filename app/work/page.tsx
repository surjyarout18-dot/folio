import type { Metadata } from 'next'
import { Projects } from '@/components/sections/projects'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected data science, business intelligence, analytics, and IoT case studies by Surjya Sarathi Rout.',
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'Work — Surjya Sarathi Rout',
    description:
      'Six end-to-end projects spanning real estate intelligence, retail BI, climate risk, sports analytics, and IoT.',
    url: '/work',
    type: 'website',
  },
}

export default function WorkPage() {
  return (
    <main>
      <Projects />
    </main>
  )
}
