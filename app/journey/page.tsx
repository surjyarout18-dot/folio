import type { Metadata } from 'next'
import { Experience } from '@/components/sections/experience'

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
    </main>
  )
}
