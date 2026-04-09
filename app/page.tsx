import { getProducts } from '@/lib/lemonsqueezy'
import Hero from '@/components/home/Hero'
import SocialProofBar from '@/components/home/SocialProofBar'
import CategoryShowcase from '@/components/home/CategoryShowcase'
import FeaturedBooks from '@/components/home/FeaturedBooks'
import ValueProps from '@/components/home/ValueProps'
import Guarantee from '@/components/home/Guarantee'

export const revalidate = 3600 // Revalidate every hour

export default async function HomePage() {
  const products = await getProducts()

  return (
    <>
      <Hero />
      <SocialProofBar />
      <CategoryShowcase />
      <FeaturedBooks products={products} />
      <ValueProps />
      <Guarantee />
    </>
  )
}
