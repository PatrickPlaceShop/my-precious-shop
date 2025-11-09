// src/App.jsx
import ProductCard from './components/ProductCard'
import coin1 from './assets/coin1.jpg'
import coin2 from './assets/coin2.jpg'
import coin3 from './assets/coin3.jpg'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-black text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold text-center">My Precious Shop</h1>
      </header>
      <main className="p-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <ProductCard name="Серебряная монета 1 oz" price={5000} image={coin1} />
          <ProductCard name="Золотая монета 1 oz" price={150000} image={coin2} />
          <ProductCard name="Платиновая монета 1 oz" price={120000} image={coin3} />
        </div>
      </main>
    </div>
  )
}

export default App