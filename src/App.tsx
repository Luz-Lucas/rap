import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Legends from './sections/Legends'
import EraTimeline from './sections/EraTimeline'
import Albums from './sections/Albums'
import Quotes from './sections/Quotes'
import Footer from './sections/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Legends />
        <EraTimeline />
        <Albums />
        <Quotes />
      </main>
      <Footer />
    </>
  )
}
