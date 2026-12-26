import { ArrowUp, Maximize2 } from 'lucide-react'
import { useCatalogFilters } from '../../hooks/useCatalogFilters'
import { useImageLightbox } from '../../hooks/useImageLightbox'
import SectionHeading from '../common/SectionHeading'
import CategoryFilter from './CategoryFilter'
import CatalogGrid from './CatalogGrid'
import ImageModal from './ImageModal'

function CatalogSection() {
  const {
    categories,
    totalProductsCount,
    activeCategory,
    filteredProducts,
    activeCategoryLabel,
    setActiveCategory,
  } = useCatalogFilters()
  const { selectedProduct, currentIndex, totalCount, openImage, closeImage, showPrevious, showNext } =
    useImageLightbox(filteredProducts)

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <section id="catalogo" className="container-page py-8 text-center sm:py-14 lg:py-16">
      <SectionHeading
        as="h1"
        eyebrow="Catálogo"
        title="Nuestros diseños florales"
        subtitle="Explora nuestras creaciones y consulta tu favorito por WhatsApp."
      />

      <div className="mt-6 sm:mt-10">
        <CategoryFilter
          categories={categories}
          totalCount={totalProductsCount}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />
      </div>

      <p className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-neutral-600 sm:mt-4 sm:text-sm">
        <span>
          {activeCategoryLabel} · {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'diseño' : 'diseños'}
        </span>
        <span aria-hidden="true" className="text-neutral-400">
          ·
        </span>
        <span className="inline-flex items-center gap-1 text-primary/80">
          <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
          Toca una foto para ver el arreglo completo
        </span>
      </p>

      <div className="mt-5 sm:mt-6">
        <CatalogGrid products={filteredProducts} onImageClick={openImage} />
      </div>

      {filteredProducts.length > 4 && (
        <div className="mt-8 flex justify-center sm:mt-10">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Volver arriba"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-primary/25 bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-soft transition-colors hover:bg-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <ArrowUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Volver arriba</span>
          </button>
        </div>
      )}

      <ImageModal
        product={selectedProduct}
        currentIndex={currentIndex}
        totalCount={totalCount}
        onClose={closeImage}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </section>
  )
}

export default CatalogSection
