import Header from './components/Header'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Cart />
        <ProductList />
      </main>
      <footer className="mt-12 bg-slate-900 py-5 text-center text-sm text-slate-300">
        Mini Shop — учебный проект на React
      </footer>
    </>
  )
}

export default App
