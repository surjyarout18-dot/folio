import type { Metadata } from 'next'
import { Projects } from '@/components/sections/projects'
import { WorkCatalog } from '@/components/sections/work-catalog'
import { PageCta } from '@/components/sections/page-cta'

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
      <WorkCatalog />
      <PageCta
        eyebrow="Keep Going"
        title="INTERESTED IN THE STORY BEHIND THE WORK?"
        description="See the timeline of education, internship experience, and certifications, or get in touch directly."
        primary={{ label: 'Explore Journey', href: '/journey' }}
        secondary={{ label: 'Contact Me', href: '/contact' }}
      />
    </main>
  )
}
