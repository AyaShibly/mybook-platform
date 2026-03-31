import FeaturedBooks from '@/components/home/FeaturedBooks'
import HeroSection from '@/components/home/HeroSection'
import HomeBlogPreview from '@/components/home/HomeBlogPreview'
import HomeNewsPreview from '@/components/home/HomeNewsPreview'
import ServicesPreview from '@/components/home/ServicesPreview'

export default function HomePage() {
  return (
    <main className="page-shell space-y-10 py-8 md:space-y-12 md:py-10">
      <HeroSection />
      <FeaturedBooks />
      <section className="grid gap-4 lg:grid-cols-2">
        <HomeBlogPreview />
        <HomeNewsPreview />
      </section>
      <ServicesPreview />
    </main>
  )
}
