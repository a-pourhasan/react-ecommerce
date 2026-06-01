import { useMemo, useState } from 'react'
import { products, PRICE_MAX } from '@/data/products'
import type { Product, ProductFilters, SortOption } from '@/types/product'

const defaultFilters: ProductFilters = {
  search: '',
  category: 'all',
  minPrice: 0,
  maxPrice: PRICE_MAX,
  inStockOnly: false,
  sort: 'featured',
}

function sortProducts(list: Product[], sort: SortOption): Product[] {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating)
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return copy
  }
}

export function useProductFilters() {
  const [filters, setFilters] = useState<ProductFilters>(defaultFilters)

  const filteredProducts = useMemo(() => {
    const q = filters.search.toLowerCase().trim()
    let result = products.filter((p) => {
      if (filters.category !== 'all' && p.category !== filters.category) return false
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false
      if (filters.inStockOnly && !p.inStock) return false
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.tags.some((t) => t.includes(q))
      ) {
        return false
      }
      return true
    })
    return sortProducts(result, filters.sort)
  }, [filters])

  const updateFilter = <K extends keyof ProductFilters>(key: K, value: ProductFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => setFilters(defaultFilters)

  return { filters, filteredProducts, updateFilter, resetFilters, totalCount: products.length }
}
