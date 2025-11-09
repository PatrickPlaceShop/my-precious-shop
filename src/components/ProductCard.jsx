export default function ProductCard({ name, price, image }) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow hover:shadow-xl transition-shadow">
      <img
        src={image}
        alt={name}
        className="w-full h-56 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-xl font-bold text-green-600 mt-1">{price} ₽</p>
      <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
        В корзину
      </button>
    </div>
  )
}