import { useQuery } from '@tanstack/react-query'
import ProductCard from './ProductCard'

async function getProducts() {
  const response = await fetch('https://dummyjson.com/products')
  if (!response.ok) throw new Error('Не удалось загрузить товары')
  const data = await response.json()
  return data.products
}

function ProductList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  if (isLoading) return <p className="py-12 text-center text-lg">Загрузка...</p>
  if (isError) return <p className="py-12 text-center text-lg text-red-600">Ошибка загрузки товаров. Попробуйте обновить страницу.</p>

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-slate-800">Наши товары</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}

export default ProductList
