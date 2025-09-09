import { Link } from 'react-router-dom'

export default function WorkerCard({ worker }) {
  const name = worker.user?.name || 'Unnamed'
  const cat = worker.category?.name || '—'
  return (
    <div className="p-5 bg-white rounded-2xl shadow hover:shadow-md border transition">
      <div className="text-lg font-semibold">{name}</div>
      <div className="text-sm text-gray-600">{cat}</div>
      <div className="mt-2">{worker.title || 'Worker'}</div>
      <div className="text-sm text-gray-600">{worker.address}</div>
      <div className="mt-2 font-semibold">৳ {worker.price} / {worker.priceUnit}</div>
      <Link to={`/workers/${worker._id}`} className="inline-block mt-3 text-blue-600 hover:underline">
        View details →
      </Link>
    </div>
  )
}
