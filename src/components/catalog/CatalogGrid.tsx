import type { Product } from '../../types/catalog'
import EmptyState from '../common/EmptyState'
import ProductCard from './ProductCard'

interface CatalogGridProps {
  products: Product[]
  onImageClick: (product: Product) => void
}

function CatalogGrid({ products, onImageClick }: CatalogGridProps) {
  if (products.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          onImageClick={onImageClick}
          priority={index < 4}
        />
      ))}
    </div>
  )
}

export default CatalogGrid
