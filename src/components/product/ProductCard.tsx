import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import type { Product } from '@/types/product'
import { formatPrice } from '@/lib/utils'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all hover:border-teal-200 hover:shadow-md"
    >
      <div className="flex aspect-square items-center justify-center bg-stone-50 text-6xl transition-transform group-hover:scale-105">
        {product.image}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-teal-600">
          {product.category}
        </p>
        <h3 className="mt-1 font-semibold text-stone-900 group-hover:text-teal-700">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-stone-500">{product.description}</p>
        <div className="mt-3 flex items-center gap-1 text-sm text-amber-600">
          <Star className="size-4 fill-amber-400 text-amber-400" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-stone-400">({product.reviews})</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-stone-900">{formatPrice(product.price)}</span>
          {!product.inStock && (
            <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-500">
              Out of stock
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
