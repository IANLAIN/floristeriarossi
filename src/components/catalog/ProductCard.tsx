import { useEffect, useRef, useState } from 'react'
import { Flower2, Maximize2, MessageCircle } from 'lucide-react'
import type { Product } from '../../types/catalog'
import { assetUrl } from '../../utils/assets'
import { buildWhatsAppLink } from '../../utils/whatsapp'
import { getButtonClasses } from '../ui/Button'

interface ProductCardProps {
  product: Product
  onImageClick: (product: Product) => void
  priority?: boolean
}

function ProductCard({ product, onImageClick, priority = false }: ProductCardProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [hasImageError, setHasImageError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(priority)

  useEffect(() => {
    if (priority || imgRef.current?.complete) {
      setIsLoaded(true)
    }
  }, [priority, product.thumbnail])

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-primary/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-card sm:rounded-2xl">
      <button
        type="button"
        onClick={() => onImageClick(product)}
        className="relative block aspect-square w-full cursor-zoom-in overflow-hidden bg-background-alt text-left transition-transform active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
        aria-label={`Ver arreglo completo: ${product.name}`}
      >
        {hasImageError ? (
          <span className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-primary/60">
            <Flower2 className="h-8 w-8" aria-hidden="true" />
            <span className="text-xs">Vista no disponible</span>
          </span>
        ) : (
          <img
            ref={imgRef}
            src={assetUrl(product.thumbnail)}
            alt={`${product.name} — Arreglo floral de Floristería Rossi`}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            {...(priority ? { fetchpriority: 'high' as const } : {})}
            width="560"
            height="560"
            onLoad={() => setIsLoaded(true)}
            onError={() => {
              setIsLoaded(true)
              setHasImageError(true)
            }}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-300 group-hover:scale-105 motion-reduce:transition-none ${
              priority || isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-1.5 text-[11px] font-medium text-white/95 shadow-sm backdrop-blur-[2px] transition-all duration-300 sm:bottom-2.5 sm:right-2.5 sm:px-2.5 sm:group-hover:bg-primary/90"
        >
          <Maximize2 className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
          <span className="hidden sm:inline sm:max-w-0 sm:overflow-hidden sm:whitespace-nowrap sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:max-w-28 sm:group-hover:opacity-100">
            Ver completo
          </span>
        </span>
      </button>
      <div className="flex flex-1 flex-col gap-2.5 p-3 sm:gap-3 sm:p-5">
        <button
          type="button"
          onClick={() => onImageClick(product)}
          className="text-center font-serif text-sm leading-snug text-primary transition-colors hover:text-primary-light focus:outline-none focus-visible:underline sm:text-lg"
        >
          {product.name}
        </button>
        <a
          href={buildWhatsAppLink(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pedir ${product.name} por WhatsApp`}
          className={getButtonClasses({
            variant: 'primary',
            size: 'sm',
            className:
              'mt-auto min-h-10 w-full gap-1.5 px-3 py-2 text-xs active:scale-[0.98] sm:min-h-11 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm',
          })}
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
          <span className="sm:hidden">Pedir</span>
          <span className="hidden sm:inline">Pedir por WhatsApp</span>
        </a>
      </div>
    </article>
  )
}

export default ProductCard
