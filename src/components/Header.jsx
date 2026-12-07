import useCartStore from '../store/useCartStore'

function Header() {
  const cart = useCartStore((state) => state.cart)

  return (
    <header className="bg-indigo-600 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <h1 className="text-2xl font-bold">Mini Shop</h1>
        <div className="rounded-full bg-white px-4 py-2 font-semibold text-indigo-700">
          Корзина: {cart.length}
        </div>
      </div>
    </header>
  )
}

export default Header
