import { ArrowRight, Instagram, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONTACT, CONTACT_PROFILES } from '../constants/data'
import { assetUrl } from '../utils/assets'
import { buildDirectionsUrl } from '../utils/maps'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { getButtonClasses } from './ui/Button'

function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100dvh-3.5rem)] w-full flex-1 items-center justify-center overflow-hidden bg-background text-center sm:min-h-[calc(100dvh-5.5rem)]">
      <div className="absolute inset-0">
        <picture className="block h-full w-full">
          <source
            media="(max-width: 640px)"
            srcSet={assetUrl('/assets/images/banner-mobile.webp')}
          />
          <img
            src={assetUrl('/assets/images/banner.webp')}
            alt=""
            width="766"
            height="500"
            fetchpriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background/90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,247,240,0.82)_0%,rgba(251,247,240,0.52)_58%,rgba(251,247,240,0.22)_100%)]"
        />
      </div>

      <div className="pointer-events-none absolute -left-16 top-10 h-44 w-44 rounded-full bg-secondary/20 blur-3xl sm:h-56 sm:w-56" />
      <div className="pointer-events-none absolute -right-10 bottom-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl sm:h-64 sm:w-64" />

      <div className="container-page relative flex max-w-3xl flex-col items-center py-6 sm:py-12 lg:py-14">
        <div className="flex w-full flex-col items-center">
          <h1 className="max-w-[18ch] text-3xl leading-tight text-primary [text-wrap:balance] sm:max-w-none sm:text-5xl lg:text-6xl">
            Arreglos florales para toda ocasión.
          </h1>

          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-neutral-800 sm:mt-4 sm:max-w-xl sm:text-lg">
            Diseños florales para cumpleaños, bienvenida, matrimonios, funerales, arreglos con
            estilo y detalles que cuentan historias en Cartago, Valle del Cauca.
          </p>

          <div className="mx-auto mt-5 flex w-full max-w-[17.5rem] flex-col items-center gap-2.5 sm:mt-8 sm:max-w-xs sm:gap-3.5">
            <Link
              to="/catalogo"
              className={getButtonClasses({
                size: 'md',
                className:
                  'min-h-11 w-full px-6 py-2.5 text-sm shadow-soft sm:min-h-12 sm:px-7 sm:py-3.5 sm:text-base',
              })}
            >
              Ver catálogo
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </Link>

            <a
              href={buildWhatsAppUrl(CONTACT.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:min-h-12 sm:px-7 sm:py-3.5 sm:text-base"
            >
              <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              WhatsApp
            </a>

            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border-2 border-primary bg-white/90 px-6 py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:min-h-12 sm:px-7 sm:py-3.5 sm:text-base"
            >
              <Instagram className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              Instagram
            </a>
          </div>

          <div className="animate-fade-up mt-5 flex w-full max-w-sm flex-col items-center gap-2 rounded-2xl border border-primary/15 bg-white/95 px-4 py-3 text-xs text-neutral-700 shadow-soft sm:mt-8 sm:max-w-md sm:gap-2.5 sm:px-6 sm:py-4 sm:text-sm">
            <div className="flex items-center justify-center gap-2 font-medium text-primary-dark">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{CONTACT.address}.</span>
            </div>
            <div className="h-px w-16 bg-primary/15" aria-hidden="true" />
            <div className="flex items-center justify-center gap-2 font-medium text-neutral-700">
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                {CONTACT_PROFILES.map((profile) => profile.whatsappDisplay).join(' - ')}
              </span>
            </div>
            <a
              href={buildDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/25 bg-primary-soft/60 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-sm"
            >
              <Navigation className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              Cómo llegar
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
