export type ProductCategory = 'electronics' | 'fashion' | 'home' | 'sports'

export interface Product {
  id: string
  name: string
  description: string
  longDescription: string
  price: number
  category: ProductCategory
  image: string
  rating: number
  reviews: number
  inStock: boolean
  tags: string[]
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'name'

export interface ProductFilters {
  search: string
  category: ProductCategory | 'all'
  minPrice: number
  maxPrice: number
  inStockOnly: boolean
  sort: SortOption
}
