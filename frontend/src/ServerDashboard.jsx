import { useParams, Navigate } from 'react-router-dom'

export default function ServerDashboard({ user }){
  const { name } = useParams()
  if(!user) return <Navigate to="/login" replace />

  return (
    <div className="flex mt-10">
      <aside className="w-48 bg-black/40 p-4 space-y-4">
        <button className="block w-full text-left hover:text-purple-400">Státusz</button>
        <button className="block w-full text-left hover:text-purple-400">Fájlok</button>
        <button className="block w-full text-left hover:text-purple-400">Mentések</button>
        <button className="block w-full text-left hover:text-purple-400">Beállítások</button>
      </aside>
      <div className="flex-1 p-6 bg-black/30 rounded ml-4">
        <h2 className="text-2xl font-bold mb-4">Szerver kezelése: {name}</h2>
        <div className="space-x-4">
          <button className="bg-green-600 px-4 py-2 rounded">Start</button>
          <button className="bg-red-600 px-4 py-2 rounded">Stop</button>
          <button className="bg-yellow-600 px-4 py-2 rounded">Restart</button>
        </div>
      </div>
    </div>
  )
}
