import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client.js'
import useAuth from '../store/authStore.js'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setAuth } = useAuth()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/api/auth/login', { email, password })
      setAuth(res.data)
      navigate('/dashboard')
    } catch (e) {
      setError(e.response?.data?.message || 'Login failed')
    }
  }

  return (
    <section className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="border rounded-xl px-3 py-2 w-full" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="px-5 py-2 rounded-xl bg-black text-white w-full">Login</button>
      </form>
    </section>
  )
}
