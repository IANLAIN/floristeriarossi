import { Instagram, MapPin, Navigation, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONTACT, CONTACT_PROFILES } from '../../constants/data'
import { assetUrl } from '../../utils/assets'
import { buildDirectionsUrl } from '../../utils/maps'
import { buildWhatsAppUrl } from '../../utils/whatsapp'
import BusinessHours from '../common/BusinessHours'

function Footer() {
  return (
    <footer className="w-full border-t border-primary/15 bg-background-alt text-neutral-700">
      <div className="container-page grid grid-cols-1 gap-8 py-8 text-center sm:grid-cols-3 sm:py-10 sm:text-left">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-serif text-xl font-bold text-primary transition-colors hover:text-primary-light focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <img
              src={assetUrl('/assets/images/hummingbird.webp')}
              alt=""
              width="24"
              height="24"
              decoding="async"
              className="h-6 w-6 shrink-0 object-contain"
            />
            <span>Floristería Rossi</span>
          </Link>
          <p className="flex items-start justify-center gap-1.5 text-sm text-neutral-600 sm:justify-start">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{CONTACT.address}</span>
          </p>
          <BusinessHours
            hours={CONTACT.hours}
            visible={CONTACT.showHours}
            className="mt-1 sm:items-start sm:text-left"
          />
          <a
            href={buildDirectionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-primary/25 bg-white px-4 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-sm"
          >
            <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Cómo llegar
          </a>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-col items-center gap-2 sm:items-center"
        >
          <p className="font-serif text-sm font-semibold uppercase tracking-wider text-primary-dark">
            Secciones
          </p>
          <ul className="flex flex-col items-center gap-1.5 text-sm">
            <li>
              <Link
                to="/"
                className="inline-flex min-h-9 items-center px-2 text-neutral-700 transition-colors hover:text-primary focus:outline-none focus-visible:underline"
              >
                Inicio
              </Link>
            </li>
            <li>
              <Link
                to="/catalogo"
                className="inline-flex min-h-9 items-center px-2 text-neutral-700 transition-colors hover:text-primary focus:outline-none focus-visible:underline"
              >
                Catálogo
              </Link>
            </li>
            <li>
              <Link
                to="/contacto"
                className="inline-flex min-h-9 items-center px-2 text-neutral-700 transition-colors hover:text-primary focus:outline-none focus-visible:underline"
              >
                Contacto
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col items-center gap-2 sm:items-end">
          <p className="font-serif text-sm font-semibold uppercase tracking-wider text-primary-dark">
            Contacto
          </p>
          <ul className="flex flex-col items-center gap-1.5 text-sm sm:items-end">
            {CONTACT_PROFILES.map((profile) => (
              <li key={profile.whatsapp}>
                <a
                  href={buildWhatsAppUrl(profile.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 text-neutral-700 transition-colors hover:text-primary focus:outline-none focus-visible:underline"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{profile.whatsappDisplay}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 text-neutral-700 transition-colors hover:text-primary focus:outline-none focus-visible:underline"
              >
                <Instagram className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span>{CONTACT.instagramHandle}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
