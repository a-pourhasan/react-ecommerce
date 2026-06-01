import { useState } from 'react'
import { ShoppingCart, Check } from 'lucide-react'
import type { Product } from '@/types/product'
import { useAppDispatch } from '@/store/hooks'
import { addToCart } from '@/store/cartSlice'
import { cn } from '@/lib/utils'

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  className?: string
  size?: 'md' | 'lg'
}

export function AddToCartButton({
  product,
  quantity = 1,
  className,
  size = 'md',
}: AddToCartButtonProps) {
  const dispatch = useAppDispatch()
  const [added, setAdded] = useState(false)

  const handleClick = () => {
    if (!product.inStock) return
    dispatch(addToCart({ product, quantity }))
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button
      type="button"
      disabled={!product.inStock}
      onClick={handleClick}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all',
        size === 'lg' ? 'px-6 py-3 text-base' : 'px-4 py-2 text-sm',
        product.inStock
          ? added
            ? 'bg-emerald-600 text-white'
            : 'bg-teal-600 text-white hover:bg-teal-700'
          : 'cursor-not-allowed bg-stone-200 text-stone-400',
        className,
      )}
    >
      {added ? (
        <>
          <Check className="size-5" />
          Added to cart
        </>
      ) : (
        <>
          <ShoppingCart className="size-5" />
          {product.inStock ? 'Add to cart' : 'Out of stock'}
        </>
      )}
    </button>
  )
}
