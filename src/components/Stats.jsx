import { useLoaderData } from 'react-router-dom'
import './Stats.css'

export async function statsLoader() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/1')
  if (!res.ok) throw new Response("Failed to load stats", { status: 500 })
  return res.json()
}

export default function Stats() {
  const user = useLoaderData()

  return (
    <div className="stats">
      <h2>Stats</h2>
      <div className="stats-info">
        <p><strong>User:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>
    </div>
  )
}

