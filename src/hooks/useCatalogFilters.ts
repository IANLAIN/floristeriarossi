import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CATEGORIES, PRODUCTS } from '../constants/data'
import type { Category, Product, FilterValue, CategoryId } from '../types/catalog'

export type { FilterValue }

export interface CategoryWithCount extends Category {
  count: number
}

export interface CatalogFilters {
  /** Categorías que tienen al menos un producto, con su cantidad total. */
  categories: CategoryWithCount[]
  /** Cantidad total de diseños en el catálogo. */
  totalProductsCount: number
  /** Categoría seleccionada ('all' = todo el catálogo). */
  activeCategory: FilterValue
  /** Productos filtrados según la categoría activa. */
  filteredProducts: Product[]
  /** Etiqueta legible de la categoría activa. */
  activeCategoryLabel: string
  /** Cambia la categoría activa (reemplaza la entrada del historial). */
  setActiveCategory: (value: FilterValue) => void
}

/**
 * Hook de responsabilidad única: gestiona el estado del filtro por categoría
 * sincronizado con el query param `?categoria=` (con replace) y calcula los productos visibles.
 */
export function useCatalogFilters(): CatalogFilters {
  const [searchParams, setSearchParams] = useSearchParams()

  const categories = useMemo<CategoryWithCount[]>(
    () =>
      CATEGORIES.map((category) => ({
        ...category,
        count: PRODUCTS.filter((p) => p.categoryId === category.id).length,
      })).filter((category) => category.count > 0),
    [],
  )

  const validCategoryIds = useMemo(
    () => new Set<CategoryId>(categories.map((category) => category.id)),
    [categories],
  )

  const activeCategory = useMemo<FilterValue>(() => {
    const param = searchParams.get('categoria')
    if (param && validCategoryIds.has(param as CategoryId)) {
      return param as CategoryId
    }
    return 'all'
  }, [searchParams, validCategoryIds])

  const setActiveCategory = useCallback(
    (value: FilterValue) => {
      const next = new URLSearchParams(searchParams)
      if (value === 'all') {
        next.delete('categoria')
      } else {
        next.set('categoria', value)
      }
      setSearchParams(next, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS
    return PRODUCTS.filter((product) => product.categoryId === activeCategory)
  }, [activeCategory])

  const activeCategoryLabel = useMemo(() => {
    if (activeCategory === 'all') return 'Todo el catálogo'
    return CATEGORIES.find((c) => c.id === activeCategory)?.label ?? 'Catálogo'
  }, [activeCategory])

  return {
    categories,
    totalProductsCount: PRODUCTS.length,
    activeCategory,
    filteredProducts,
    activeCategoryLabel,
    setActiveCategory,
  }
}
