import CatalogSection from '../components/catalog/CatalogSection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function Catalog() {
  useDocumentTitle('Catálogo Floral | Floristería Rossi', {
    description:
      'Explora 81 arreglos florales de Floristería Rossi en Cartago: bouquets, engalanados, fruteros, fúnebres y fúnebres en piaña. Pide tu favorito por WhatsApp.',
    canonicalPath: '/catalogo',
  })

  return <CatalogSection />
}

export default Catalog
