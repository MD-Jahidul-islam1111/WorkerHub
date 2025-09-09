import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/client.js'

export default function WorkerDetail() {
  const { id } = useParams()
  const [data, setData] = useState(null)

  useEffect(() => {
    api.get(`/api/workers/${id}`).then(res => setData(res.data)).catch(() => setData(null))
  }, [id])

  if (!data) return <div>Loading...</div>

  const name = data.user?.name || '—'
  const cat = data.category?.name || '—'

  return (
    <section>
      <h2 className="text-2xl font-bold mb-2">{name}</h2>
      <div className="text-gray-600">{cat}</div>
      <div className="mt-3">{data.title}</div>
      <div className="mt-1 text-gray-700">{data.bio}</div>
      <div className="mt-2 text-sm">Address: {data.address}</div>
      <div className="mt-2 font-semibold">৳ {data.price} / {data.priceUnit}</div>
      <div className="mt-2 text-sm">Experience: {data.experienceYears} years</div>
      <div className="mt-4">
        <button className="px-5 py-2 rounded-xl bg-black text-white">Contact</button>
      </div>
    </section>
  )
}
