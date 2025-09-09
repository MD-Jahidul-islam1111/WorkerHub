import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client.js'
import useAuth from '../store/authStore.js'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setAuth } = useAuth()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/api/auth/register', form)
      setAuth(res.data)
      navigate('/dashboard')
    } catch (e) {
      setError(e.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <section className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create an account</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <select className="border rounded-xl px-3 py-2 w-full" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="customer">Customer</option>
          <option value="worker">Worker</option>
        </select>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="px-5 py-2 rounded-xl bg-black text-white w-full">Register</button>
      </form>
    </section>
  )
}
