import useCartStore from '../store/useCartStore'

function Cart() {
  const cart = useCartStore((state) => state.cart)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const total = cart.reduce((sum, product) => sum + product.price, 0)

  return (
    <section className="mb-10 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-2xl font-bold text-slate-800">Корзина</h2>
      {cart.length === 0 ? (
        <p className="text-slate-500">Корзина пуста</p>
      ) : (
        <>
          <div className="space-y-3">
            {cart.map((product) => (
              <div key={product.cartId} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <span className="font-medium text-slate-700">{product.title}</span>
                <div className="flex items-center gap-4">
                  <span className="font-semibold text-indigo-600">${product.price}</span>
                  <button onClick={() => removeFromCart(product.cartId)} className="rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-200">
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-right text-xl font-bold text-slate-800">Итого: ${total.toFixed(2)}</p>
        </>
      )}
    </section>
  )
}

export default Cart
