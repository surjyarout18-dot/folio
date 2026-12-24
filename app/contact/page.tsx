import type { Metadata } from 'next'
import { Contact } from '@/components/sections/contact'
import { ContactDetails } from '@/components/sections/contact-details'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Surjya Sarathi Rout for data science, analytics engineering, and business intelligence opportunities.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact — Surjya Sarathi Rout',
    description:
      'Initiate dialogue via email, LinkedIn, GitHub, or download the resume.',
    url: '/contact',
    type: 'website',
  },
}

export default function ContactPage() {
  return (
    <main className="pt-10 md:pt-12">
      <Contact />
      <ContactDetails />
    </main>
  )
}
