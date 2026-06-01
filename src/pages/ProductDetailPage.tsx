import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Star } from 'lucide-react'
import { getProductById, products } from '@/data/products'
import { AddToCartButton } from '@/components/product/AddToCartButton'
import { ProductCard } from '@/components/product/ProductCard'
import { formatPrice } from '@/lib/utils'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const product = id ? getProductById(id) : undefined
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-stone-900">Product not found</h1>
        <Link to="/" className="mt-4 inline-block text-teal-600 hover:text-teal-700">
          ← Back to shop
        </Link>
      </div>
    )
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900"
      >
        <ArrowLeft className="size-4" />
        Back to products
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-3xl border border-stone-200 bg-stone-50 text-[8rem] sm:text-[10rem]">
          {product.image}
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-medium uppercase tracking-wide text-teal-600">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-1 text-amber-600">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-4 ${
                    i < Math.round(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-stone-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-stone-500">
              {product.rating} · {product.reviews} reviews
            </span>
          </div>

          <p className="mt-6 text-3xl font-bold text-stone-900">{formatPrice(product.price)}</p>

          <p className="mt-4 leading-relaxed text-stone-600">{product.longDescription}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
              >
                #{tag}
              </span>
            ))}
          </div>

          <p className="mt-4 text-sm font-medium">
            {product.inStock ? (
              <span className="text-emerald-600">✓ In stock</span>
            ) : (
              <span className="text-red-600">Out of stock</span>
            )}
          </p>

          {product.inStock && (
            <div className="mt-6 flex items-center gap-4">
              <label className="text-sm font-medium text-stone-700">Quantity</label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="rounded-lg border border-stone-200 px-3 py-2 text-sm"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-8">
            <AddToCartButton product={product} quantity={quantity} size="lg" />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-stone-200 pt-12">
          <h2 className="text-xl font-bold text-stone-900">You may also like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
