import { MapPin, Navigation } from 'lucide-react'
import { Link } from 'react-router-dom'
import BusinessHours from '../components/common/BusinessHours'
import ContactProfileCard from '../components/contact/ContactProfileCard'
import SectionHeading from '../components/common/SectionHeading'
import { getButtonClasses } from '../components/ui/Button'
import { CONTACT, CONTACT_PROFILES } from '../constants/data'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { buildDirectionsUrl } from '../utils/maps'

function Contact() {
  useDocumentTitle('Contacto | Floristería Rossi', {
    description:
      'Contacta a Floristería Rossi en Cartago, Valle del Cauca. Carrera 3 #10-57, Local 2. WhatsApp, Instagram y cómo llegar.',
    canonicalPath: '/contacto',
  })

  return (
    <section className="container-page flex flex-col items-center py-8 text-center sm:py-14 lg:py-16">
      <SectionHeading
        as="h1"
        title="Contáctanos"
        subtitle="Estamos listos para ayudarte a elegir el arreglo ideal."
      />

      <div className="mt-7 grid w-full max-w-4xl grid-cols-1 justify-items-center gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
        {CONTACT_PROFILES.map((profile) => (
          <ContactProfileCard key={profile.name} profile={profile} />
        ))}
      </div>

      <div className="mt-6 flex w-full max-w-md flex-col items-center gap-3 rounded-2xl border border-primary/15 bg-white px-5 py-5 text-center shadow-soft sm:mt-8 sm:px-6 sm:py-6">
        <div className="flex items-center justify-center gap-2 text-sm font-medium text-primary-dark sm:text-base">
          <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{CONTACT.address}</span>
        </div>
        <BusinessHours hours={CONTACT.hours} visible={CONTACT.showHours} />
        <a
          href={buildDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
          Cómo llegar
        </a>
      </div>

      <Link
        to="/catalogo"
        className={getButtonClasses({
          variant: 'primary',
          size: 'md',
          className: 'mt-8 text-sm sm:mt-10 sm:text-base',
        })}
      >
        Ver catálogo
      </Link>
    </section>
  )
}

export default Contact
