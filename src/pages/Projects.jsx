import React from "react"

const projects = [
  {
    id: 1,
    name: "Shualeduri Livid",
    desc: "A web project deployed on Vercel showcasing modern React routing and layout design.",
    site: "https://shualeduri-livid.vercel.app",
    github: "https://github.com/thesana1/shualeduri"
  },
  {
    id: 2,
    name: "Zafxulisdavaleba 1",
    desc: "A simple React project demonstrating routing and components practice.",
    site: "https://zafxulisdavaleba1.vercel.app",
    github: "https://github.com/thesana1/zafxulisdavaleba1"
  },
  {
    id: 3,
    name: "Zafxulisdavaleba 2",
    desc: "An improved version with additional styling and functionality.",
    site: "https://zafxulisdavaleba2.vercel.app",
    github: "https://github.com/thesana1/zafxulisdavaleba2"
  }
]

export default function Projects() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Projects Page</h1>
      {projects.map(p => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ccc",
            margin: "10px 0",
            padding: "10px",
            borderRadius: "8px"
          }}
        >
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          <p>
            <a href={p.site} target="_blank" rel="noreferrer">{p.site}</a><br />
            <a href={p.github} target="_blank" rel="noreferrer">{p.github}</a>
          </p>
        </div>
      ))}
    </div>
  )
}
