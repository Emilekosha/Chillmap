import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Categories from './components/Categories'
import Map from './components/Map'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Categories />
        <Map />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}