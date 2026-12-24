import type { Metadata } from 'next'
import { About } from '@/components/sections/about'
import { AboutDetails } from '@/components/sections/about-details'
import { PageCta } from '@/components/sections/page-cta'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Background, engineering philosophy, analytical methodology, and impact metrics of Surjya Sarathi Rout — Data Scientist & Analytics Engineer.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About — Surjya Sarathi Rout',
    description:
      'Engineer by training, analyst by instinct. Learn how Surjya turns raw signals into actionable decisions.',
    url: '/about',
    type: 'profile',
  },
}

export default function AboutPage() {
  return (
    <main className="pt-10 md:pt-12">
      <About />
      <AboutDetails />
      <PageCta
        eyebrow="Continue Exploring"
        title="SEE THE TOOLKIT IN ACTION."
        description="Explore the technical instruments behind these pipelines or dive into six end-to-end case studies."
        primary={{ label: 'Explore Skills', href: '/skills' }}
        secondary={{ label: 'View Work', href: '/work' }}
      />
    </main>
  )
}
