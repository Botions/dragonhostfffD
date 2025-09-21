import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login({ setUser }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e){
    e.preventDefault()
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ email, password })
    })
    const data = await res.json()
    setMsg(data.message)
    if(data.success){
      setUser({ email, username: data.username })
      navigate('/servers')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-black/40 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Bejelentkezés</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email" className="w-full p-3 rounded text-black" required/>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Jelszó" className="w-full p-3 rounded text-black" required/>
        <button className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded">Bejelentkezem</button>
      </form>
      {msg && <p className="mt-4 text-green-400">{msg}</p>}
    </div>
  )
}
