import { Hero } from '@/components/hero/hero'
import { HomeDirectory } from '@/components/sections/home-directory'
import { HomeFeatured } from '@/components/sections/home-featured'
import { PageCta } from '@/components/sections/page-cta'

export default function Home() {
  return (
    <main>
      <Hero />
      <HomeDirectory />
      <HomeFeatured />
      <PageCta
        eyebrow="Next Step"
        title="READY TO BUILD SOMETHING MEASURABLE?"
        description="Explore the full project archive or reach out directly to discuss data science, analytics engineering, and BI opportunities."
        primary={{ label: 'Start a conversation', href: '/contact' }}
        secondary={{ label: 'About Surjya', href: '/about' }}
      />
    </main>
  )
}
