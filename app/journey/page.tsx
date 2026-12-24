import type { Metadata } from 'next'
import { Experience } from '@/components/sections/experience'
import { JourneyDetails } from '@/components/sections/journey-details'
import { PageCta } from '@/components/sections/page-cta'

export const metadata: Metadata = {
  title: 'Journey',
  description:
    'Timeline and milestones from B.E. Electronics & Communication Engineering to Data Science and Analytics Engineering.',
  alternates: {
    canonical: '/journey',
  },
  openGraph: {
    title: 'Journey — Surjya Sarathi Rout',
    description:
      'Career timeline, education, internship experience, certifications, and independent systems.',
    url: '/journey',
    type: 'website',
  },
}

export default function JourneyPage() {
  return (
    <main className="pt-10 md:pt-12">
      <Experience />
      <JourneyDetails />
      <PageCta
        eyebrow="Next Step"
        title="LET'S BUILD THE NEXT MILESTONE."
        description="Review the shipped case studies or reach out to discuss data science and analytics opportunities."
        primary={{ label: 'Get in Touch', href: '/contact' }}
        secondary={{ label: 'Selected Work', href: '/work' }}
      />
    </main>
  )
}
