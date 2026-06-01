import { ProductCard } from '@/components/product/ProductCard'
import { ProductFilters } from '@/components/product/ProductFilters'
import { useProductFilters } from '@/hooks/useProductFilters'

export function ProductsPage() {
  const { filters, filteredProducts, updateFilter, resetFilters } = useProductFilters()

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900">Shop all products</h1>
        <p className="mt-2 text-stone-500">
          Browse our collection — filter by category, price, and more.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <ProductFilters
          filters={filters}
          resultCount={filteredProducts.length}
          onUpdate={updateFilter}
          onReset={resetFilters}
        />

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-200 bg-white py-20 text-center">
            <p className="text-lg font-medium text-stone-700">No products found</p>
            <p className="mt-1 text-sm text-stone-500">Try adjusting your filters</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
