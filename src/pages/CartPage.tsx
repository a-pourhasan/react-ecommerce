import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { CartItemRow } from '@/components/cart/CartItemRow'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { clearCart, selectCartItems, selectCartSubtotal } from '@/store/cartSlice'
import { formatPrice } from '@/lib/utils'

export function CartPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const subtotal = useAppSelector(selectCartSubtotal)
  const shipping = items.length > 0 ? (subtotal >= 100 ? 0 : 9.99) : 0
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-stone-100">
          <ShoppingBag className="size-10 text-stone-400" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-stone-900">Your cart is empty</h1>
        <p className="mt-2 text-stone-500">Add some products to get started.</p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700"
        >
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">Shopping cart</h1>
        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="text-sm font-medium text-red-600 hover:text-red-700"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-stone-200 bg-white px-6 shadow-sm">
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-stone-900">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone-500">Subtotal</dt>
              <dd className="font-medium">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone-500">Shipping</dt>
              <dd className="font-medium">
                {shipping === 0 ? 'Free' : formatPrice(shipping)}
              </dd>
            </div>
            {subtotal < 100 && subtotal > 0 && (
              <p className="text-xs text-teal-600">
                Add {formatPrice(100 - subtotal)} more for free shipping
              </p>
            )}
            <div className="flex justify-between border-t border-stone-100 pt-3 text-base">
              <dt className="font-semibold text-stone-900">Total</dt>
              <dd className="font-bold text-stone-900">{formatPrice(total)}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="mt-6 w-full rounded-xl bg-stone-900 py-3 font-semibold text-white hover:bg-stone-800"
            onClick={() => alert('Checkout is simulated for this portfolio demo.')}
          >
            Proceed to checkout
          </button>
          <Link
            to="/"
            className="mt-4 block text-center text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            Continue shopping
          </Link>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-stone-400">
        Cart state is managed with <strong>Redux Toolkit</strong> — persists while you browse.
      </p>
    </div>
  )
}
