import Hero from '../components/Hero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function Home() {
  useDocumentTitle('Floristería Rossi | Catálogo Floral', {
    description:
      'Floristería Rossi en Cartago, Valle del Cauca. Diseños florales para cumpleaños, bienvenida, matrimonios, funerales y toda ocasión.',
    canonicalPath: '/',
  })

  return <Hero />
}

export default Home
