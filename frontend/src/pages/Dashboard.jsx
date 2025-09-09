import { useEffect, useState } from 'react'
import api from '../api/client.js'
import useAuth from '../store/authStore.js'

export default function Dashboard() {
  const { user } = useAuth()
  const [me, setMe] = useState(null)
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ category: '', title: '', bio: '', address: '', price: 0, priceUnit: 'hour', experienceYears: 0, isAvailable: true })
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get('/api/auth/me').then(res => setMe(res.data))
    api.get('/api/categories').then(res => setCategories(res.data))
  }, [])

  useEffect(() => {
    if (user?.role === 'worker') {
      api.get('/api/workers/me').then(res => {
        if (res.data) setForm({ 
          category: res.data.category?._id || res.data.category,
          title: res.data.title || '',
          bio: res.data.bio || '',
          address: res.data.address || '',
          price: res.data.price || 0,
          priceUnit: res.data.priceUnit || 'hour',
          experienceYears: res.data.experienceYears || 0,
          isAvailable: res.data.isAvailable ?? true
        })
      }).catch(() => {})
    }
  }, [user])

  const saveProfile = async (e) => {
    e.preventDefault()
    try {
      await api.post('/api/workers/me', form)
      setMessage('Profile saved ✅')
    } catch (e) {
      setMessage(e.response?.data?.message || 'Failed to save')
    }
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
      <div className="text-gray-600 mb-6">Welcome, {user?.name}. Role: <b>{user?.role}</b></div>

      {user?.role === 'worker' && (
        <div className="max-w-2xl">
          <h3 className="text-xl font-semibold mb-3">My Worker Profile</h3>
          <form onSubmit={saveProfile} className="grid grid-cols-1 gap-3">
            <select className="border rounded-xl px-3 py-2" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
              <option value="">Select Category</option>
              {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <input className="border rounded-xl px-3 py-2" placeholder="Title e.g. Senior Plumber" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            <textarea className="border rounded-xl px-3 py-2" placeholder="Bio" value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
            <input className="border rounded-xl px-3 py-2" placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <input className="border rounded-xl px-3 py-2" placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
              <select className="border rounded-xl px-3 py-2" value={form.priceUnit} onChange={e => setForm({ ...form, priceUnit: e.target.value })}>
                <option value="hour">per hour</option>
                <option value="day">per day</option>
                <option value="job">per job</option>
              </select>
            </div>
            <input className="border rounded-xl px-3 py-2" placeholder="Experience (years)" type="number" value={form.experienceYears} onChange={e => setForm({ ...form, experienceYears: Number(e.target.value) })} />
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={form.isAvailable} onChange={e => setForm({ ...form, isAvailable: e.target.checked })} />
              <span>Available for work</span>
            </label>
            <button className="px-5 py-2 rounded-xl bg-black text-white">Save</button>
            {message && <div className="text-sm text-gray-700">{message}</div>}
          </form>
        </div>
      )}

      {user?.role === 'customer' && (
        <div>
          <h3 className="text-xl font-semibold mb-3">Find Workers</h3>
          <p>Use the <b>Categories</b> or <b>Workers</b> page to browse and contact workers.</p>
        </div>
      )}

      {user?.role === 'admin' && (
        <div>
          <h3 className="text-xl font-semibold mb-3">Admin Quick Links</h3>
          <ul className="list-disc ml-5">
            <li>Manage categories on the <b>Admin</b> page.</li>
          </ul>
        </div>
      )}
    </section>
  )
}
