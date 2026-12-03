import { Suspense, lazy, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { Hero } from '@/components/sections/Hero'
import { destroySmoothScroll, initSmoothScroll } from '@/lib/lenis'

const BelowFold = lazy(() => import('@/components/BelowFold'))
const Footer = lazy(() => import('@/components/FooterLazy'))

export default function App() {
  useEffect(() => {
    initSmoothScroll()
    return destroySmoothScroll
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <BelowFold />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <WhatsAppButton />
    </>
  )
}
