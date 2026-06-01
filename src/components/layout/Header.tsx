import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag, Store } from 'lucide-react'
import { useAppSelector } from '@/store/hooks'
import { selectCartCount } from '@/store/cartSlice'
import { cn } from '@/lib/utils'

export function Header() {
  const cartCount = useAppSelector(selectCartCount)

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-stone-900">
          <span className="flex size-9 items-center justify-center rounded-lg bg-teal-600 text-white">
            <Store className="size-5" />
          </span>
          <span className="hidden sm:inline">ShopStore</span>
        </Link>

        <nav className="flex items-center gap-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                'text-sm font-medium transition-colors',
                isActive ? 'text-teal-700' : 'text-stone-500 hover:text-stone-900',
              )
            }
          >
            Products
          </NavLink>
          <Link
            to="/cart"
            className="relative flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-800"
          >
            <ShoppingBag className="size-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-teal-500 text-xs font-bold text-white">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}
