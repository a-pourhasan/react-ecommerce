import { SlidersHorizontal, X } from 'lucide-react'
import { categories, PRICE_MAX } from '@/data/products'
import type { ProductFilters as Filters } from '@/types/product'
import type { SortOption } from '@/types/product'

interface ProductFiltersProps {
  filters: Filters
  resultCount: number
  onUpdate: <K extends keyof Filters>(key: K, value: Filters[K]) => void
  onReset: () => void
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name A–Z' },
]

export function ProductFilters({ filters, resultCount, onUpdate, onReset }: ProductFiltersProps) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.category !== 'all' ||
    filters.minPrice > 0 ||
    filters.maxPrice < PRICE_MAX ||
    filters.inStockOnly

  return (
    <aside className="space-y-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold text-stone-900">
          <SlidersHorizontal className="size-4 text-teal-600" />
          Filters
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-xs font-medium text-teal-600 hover:text-teal-700"
          >
            <X className="size-3" />
            Reset
          </button>
        )}
      </div>

      <p className="text-sm text-stone-500">
        Showing <strong className="text-stone-900">{resultCount}</strong> products
      </p>

      <div className="space-y-2">
        <label htmlFor="search" className="text-sm font-medium text-stone-700">
          Search
        </label>
        <input
          id="search"
          type="search"
          placeholder="Name, tag..."
          value={filters.search}
          onChange={(e) => onUpdate('search', e.target.value)}
          className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
        />
      </div>

      <div className="space-y-2">
        <span className="text-sm font-medium text-stone-700">Category</span>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => onUpdate('category', cat.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                filters.category === cat.value
                  ? 'bg-teal-600 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="font-medium text-stone-700">Price range</span>
          <span className="text-stone-500">
            ${filters.minPrice} – ${filters.maxPrice}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={PRICE_MAX}
          value={filters.maxPrice}
          onChange={(e) => onUpdate('maxPrice', Number(e.target.value))}
          className="w-full accent-teal-600"
        />
      </div>

      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) => onUpdate('inStockOnly', e.target.checked)}
          className="size-4 rounded border-stone-300 text-teal-600 focus:ring-teal-500"
        />
        <span className="text-sm text-stone-700">In stock only</span>
      </label>

      <div className="space-y-2">
        <label htmlFor="sort" className="text-sm font-medium text-stone-700">
          Sort by
        </label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(e) => onUpdate('sort', e.target.value as SortOption)}
          className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </aside>
  )
}
