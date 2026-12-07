import useCartStore from '../store/useCartStore'

function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart)

  const handleAdd = () => {
    addToCart({ ...product, cartId: `${product.id}-${Date.now()}-${Math.random()}` })
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-52 items-center justify-center bg-white p-4">
        <img className="h-full max-w-full object-contain" src={product.thumbnail} alt={product.title} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h2 className="mb-2 line-clamp-2 min-h-12 text-lg font-semibold text-slate-800">{product.title}</h2>
        <p className="mb-4 text-xl font-bold text-indigo-600">${product.price}</p>
        <button onClick={handleAdd} className="mt-auto rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 active:scale-95">
          В корзину
        </button>
      </div>
    </article>
  )
}

export default ProductCard
