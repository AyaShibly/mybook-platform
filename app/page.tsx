import ExploreCategories from '@/components/home/ExploreCategories'
import FeaturedBooks from '@/components/home/FeaturedBooks'
import HeroSection from '@/components/home/HeroSection'
import HomeBlogPreview from '@/components/home/HomeBlogPreview'
import HomeNewsPreview from '@/components/home/HomeNewsPreview'
import ServicesPreview from '@/components/home/ServicesPreview'

export default function HomePage() {
  return (
    <main className="page-shell space-y-10 pb-10 pt-6 md:space-y-12 md:pb-14 md:pt-8">
      <HeroSection />
      <ExploreCategories />
      <FeaturedBooks />
      <section className="grid gap-5 lg:grid-cols-2">
        <HomeBlogPreview />
        <HomeNewsPreview />
      </section>
      <ServicesPreview />
    </main>
  )
}
