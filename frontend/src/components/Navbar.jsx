import { Link, NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../store/authStore.js'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="border-b">
      <div className="container-app flex items-center justify-between py-4">
        <Link to="/" className="text-2xl font-bold">WorkerHub</Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/categories" className={({isActive}) => isActive ? 'font-semibold' : ''}>Categories</NavLink>
          <NavLink to="/workers" className={({isActive}) => isActive ? 'font-semibold' : ''}>Workers</NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={({isActive}) => isActive ? 'font-semibold' : ''}>Admin</NavLink>
          )}
          {user ? (
            <>
              <NavLink to="/dashboard" className={({isActive}) => isActive ? 'font-semibold' : ''}>Dashboard</NavLink>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="px-3 py-1 rounded-md border hover:bg-gray-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({isActive}) => isActive ? 'font-semibold' : ''}>Login</NavLink>
              <NavLink to="/register" className={({isActive}) => isActive ? 'font-semibold' : ''}>Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
