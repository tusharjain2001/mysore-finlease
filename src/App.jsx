import About from './components/About'
import Contact from './components/Contact'
import Faqs from './components/Faqs'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Loans from './components/Loans'
import Process from './components/Process'
import WhatsAppFloat from './components/WhatsAppFloat'
import WhyUs from './components/WhyUs'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="absolute -top-16 left-4 z-[100] rounded-[10px] bg-brand px-4 py-2.5 font-bold text-ink transition-[top] duration-200 focus:top-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Loans />
        <WhyUs />
        <Process />
        <About />
        <Faqs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
