import React from "react"
import { useParams, Link } from "react-router-dom"

export default function HobbyDetail() {
  const { id } = useParams()

  const hobbyDetails = {
    chess: "Playing chess helps me stay focused and think strategically. I enjoy challenging friends online and improving with every game.",
    reading: "Reading books lets me explore new ideas and worlds. I love fiction and psychology, and I try to read at least a few pages every night.",
    soccer: "Playing soccer is my favorite way to stay active. I play with my classmates on weekends — it’s fun, competitive, and keeps me fit.",
    watching: "Watching movies helps me relax and learn storytelling techniques. I enjoy thrillers, sci-fi, and sometimes documentaries."
  }

  const hobbyName = id[0].toUpperCase() + id.slice(1)
  const description = hobbyDetails[id] || "This is one of my hobbies that I enjoy doing in my free time."

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/hobby">← Back</Link>
      <h2>{hobbyName}</h2>
      <p>{description}</p>
    </div>
  )
}
