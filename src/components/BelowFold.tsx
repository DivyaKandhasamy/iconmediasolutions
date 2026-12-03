import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Metrics } from './sections/Metrics'
import { Services } from './sections/Services'
import { Work } from './sections/Work'

export default function BelowFold() {
  return (
    <>
      <Metrics />
      <About />
      <Work />
      <Services />
      <Contact />
    </>
  )
}
