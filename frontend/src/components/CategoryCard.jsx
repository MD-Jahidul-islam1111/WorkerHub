// /components/CategoryCard.jsx
export default function CategoryCard({ category, onClick }) {
  return (
    <button
      onClick={onClick}
      className="p-5 w-full bg-white rounded-2xl shadow hover:shadow-md border text-left transition"
    >
      {/* No <img> at all */}
      <div className="text-lg font-semibold">{category.name}</div>
      <div className="text-sm text-gray-600 mt-1">{category.description || '—'}</div>
    </button>
  )
}
