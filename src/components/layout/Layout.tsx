import { Outlet } from 'react-router-dom'
import { Header } from './Header'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-stone-200 bg-white py-8 text-center text-sm text-stone-500">
        Portfolio demo · React + Redux Toolkit
      </footer>
    </div>
  )
}
