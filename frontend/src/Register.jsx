import { useState } from 'react'

export default function Register(){
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [msg, setMsg] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    if(password !== confirm){ setMsg('A jelszavak nem egyeznek'); return }
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ username, email, password })
    })
    const data = await res.json()
    setMsg(data.message)
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-black/40 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Regisztráció</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Felhasználónév" className="w-full p-3 rounded text-black" required/>
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email" className="w-full p-3 rounded text-black" required/>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Jelszó" className="w-full p-3 rounded text-black" required/>
        <input value={confirm} onChange={e=>setConfirm(e.target.value)} type="password" placeholder="Jelszó újra" className="w-full p-3 rounded text-black" required/>
        <button className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded">Regisztrálok</button>
      </form>
      {msg && <p className="mt-4 text-green-400">{msg}</p>}
    </div>
  )
}
