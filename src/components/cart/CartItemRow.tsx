import { Minus, Plus, Trash2 } from 'lucide-react'
import { useAppDispatch } from '@/store/hooks'
import { removeFromCart, updateQuantity, type CartItem } from '@/store/cartSlice'
import { formatPrice } from '@/lib/utils'

interface CartItemRowProps {
  item: CartItem
}

export function CartItemRow({ item }: CartItemRowProps) {
  const dispatch = useAppDispatch()

  return (
    <div className="flex gap-4 border-b border-stone-100 py-4 last:border-0">
      <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-stone-50 text-3xl">
        {item.image}
      </div>
      <div className="flex flex-1 flex-col justify-between sm:flex-row sm:items-center">
        <div>
          <h3 className="font-medium text-stone-900">{item.name}</h3>
          <p className="text-sm text-stone-500">{formatPrice(item.price)} each</p>
        </div>
        <div className="mt-3 flex items-center gap-4 sm:mt-0">
          <div className="flex items-center rounded-lg border border-stone-200">
            <button
              type="button"
              onClick={() =>
                dispatch(
                  updateQuantity({
                    productId: item.productId,
                    quantity: item.quantity - 1,
                  }),
                )
              }
              className="rounded-l-lg p-2 hover:bg-stone-50"
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" />
            </button>
            <span className="min-w-[2rem] text-center text-sm font-medium">{item.quantity}</span>
            <button
              type="button"
              onClick={() =>
                dispatch(
                  updateQuantity({
                    productId: item.productId,
                    quantity: item.quantity + 1,
                  }),
                )
              }
              className="rounded-r-lg p-2 hover:bg-stone-50"
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <p className="min-w-[4rem] text-right font-semibold text-stone-900">
            {formatPrice(item.price * item.quantity)}
          </p>
          <button
            type="button"
            onClick={() => dispatch(removeFromCart(item.productId))}
            className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600"
            aria-label="Remove item"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
