import type { Metadata } from 'next'
import { About } from '@/components/sections/about'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Background, engineering philosophy, and impact metrics of Surjya Sarathi Rout — Data Scientist & Analytics Engineer.',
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
    </main>
  )
}
