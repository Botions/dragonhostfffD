import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Servers({ user }){
  const [servers, setServers] = useState([])
  const [newName, setNewName] = useState('')
  const [newType, setNewType] = useState('fivem')

  useEffect(()=>{
    if(user){
      fetch('/api/servers?email='+encodeURIComponent(user.email))
        .then(r=>r.json()).then(setServers)
    }
  },[user])

  async function handleCreate(e){
    e.preventDefault()
    const res = await fetch('/api/create-server', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ email: user.email, name: newName, type: newType })
    })
    const data = await res.json()
    setServers(data.servers)
    setNewName('')
  }

  if(!user) return <p className="text-center mt-20">Jelentkezz be a szerverek megtekintéséhez.</p>

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">Szervereid</h2>
      <form onSubmit={handleCreate} className="space-y-4 mb-8">
        <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="Szerver neve" className="w-full p-3 rounded text-black" required/>
        <select value={newType} onChange={e=>setNewType(e.target.value)} className="w-full p-3 rounded text-black">
          <option value="fivem">FiveM</option>
          <option value="minecraft">Minecraft</option>
        </select>
        <button className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded">Szerver létrehozása</button>
      </form>
      {servers.length > 0 && (
        <ul className="space-y-4">
          {servers.map((s,i)=>(
            <li key={i} className="p-4 bg-black/40 rounded flex justify-between items-center">
              <span>{s.name} ({s.type})</span>
              <Link to={"/servers/"+encodeURIComponent(s.name)} className="bg-purple-600 px-3 py-1 rounded">Megnyitás</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
