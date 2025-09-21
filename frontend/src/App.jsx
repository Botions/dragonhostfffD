import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Home from './Home'
import Register from './Register'
import Login from './Login'
import Servers from './Servers'
import ServerDashboard from './ServerDashboard'

export default function App(){
  const [user, setUser] = useState(null) // { email, username }
  const navigate = useNavigate()

  function handleLogout(){
    setUser(null)
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-black text-white">
      <header className="p-4 flex justify-between items-center bg-black/40">
        <h1 className="text-2xl font-bold text-purple-400">DragonHost</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-purple-300">Home</Link>
          {user ? (
            <>
              <Link to="/servers" className="hover:text-purple-300">Szervereid</Link>
              <button onClick={handleLogout} className="hover:text-purple-300">Kijelentkezés</button>
              <span className="ml-4 text-green-400 text-sm">✅ Bejelentkezve: {user.username}</span>
            </>
          ) : (
            <>
              <Link to="/register" className="hover:text-purple-300">Regisztráció</Link>
              <Link to="/login" className="hover:text-purple-300">Bejelentkezés</Link>
            </>
          )}
        </nav>
      </header>
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login setUser={setUser}/>} />
          <Route path="/servers" element={<Servers user={user}/>} />
          <Route path="/servers/:name" element={<ServerDashboard user={user}/>} />
        </Routes>
      </main>
    </div>
  )
}
