import { useEffect, useState } from 'react'
import api from '../api/client.js'

export default function Admin() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [message, setMessage] = useState('')

  const refresh = () => api.get('/api/categories').then(res => setCategories(res.data))
  useEffect(() => { refresh() }, [])

  const add = async (e) => {
    e.preventDefault()
    setMessage('')
    try {
      await api.post('/api/categories', { name, description: desc })
      setName(''); setDesc(''); refresh()
      setMessage('Category added ✅')
    } catch (e) {
      setMessage(e.response?.data?.message || 'Failed to add')
    }
  }

  const remove = async (id) => {
    if (!confirm('Delete category?')) return
    await api.delete('/api/categories/' + id)
    refresh()
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Admin Panel</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-white border rounded-2xl">
          <h3 className="font-semibold mb-2">Add Category</h3>
          <form onSubmit={add} className="space-y-3">
            <input className="border rounded-xl px-3 py-2 w-full" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
            <input className="border rounded-xl px-3 py-2 w-full" placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
            <button className="px-5 py-2 rounded-xl bg-black text-white">Add</button>
            {message && <div className="text-sm text-gray-700">{message}</div>}
          </form>
        </div>

        <div className="p-4 bg-white border rounded-2xl">
          <h3 className="font-semibold mb-2">Categories</h3>
          <ul className="space-y-2">
            {categories.map(c => (
              <li key={c._id} className="flex items-center justify-between border rounded-xl px-3 py-2">
                <div>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-sm text-gray-600">{c.description}</div>
                </div>
                <button onClick={() => remove(c._id)} className="px-3 py-1 rounded-xl border">Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
