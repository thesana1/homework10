import React from "react"
import { Link } from "react-router-dom"

const hobbies = [
  { id: "chess", name: "Playing Chess" },
  { id: "reading", name: "Reading Book" },
  { id: "soccer", name: "Playing Soccer" },
  { id: "watching", name: "Watching Movies" }
]

export default function Hobby() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Hobby Page</h1>
      {hobbies.map(h => (
        <div key={h.id} style={{ margin: "10px 0" }}>
          <p>{h.name}</p>
          <Link to={`/hobby/${h.id}`}>Show more</Link>
        </div>
      ))}
    </div>
  )
}
