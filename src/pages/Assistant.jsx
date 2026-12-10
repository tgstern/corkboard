import { useState } from 'react'
import { PageHeader } from '../shell.jsx'
import { useStore } from '../store.jsx'
import { track } from '../track.js'

export function draftTasks(projectName) {
  return [`Write a brief for ${projectName}`, `Agree the ${projectName} deadline`, `List open questions for ${projectName}`]
}

function reply(question, workspace) {
  const text = question.toLowerCase()
  const open = workspace.projects.flatMap(({ tasks }) => tasks).filter(({ status }) => status === 'open')
  if (text.includes('overdue') || text.includes('open')) return `You have ${open.length} open tasks across ${workspace.projects.length} projects.`
  if (text.includes('project')) return `Your projects: ${workspace.projects.map(({ name }) => name).join(', ') || 'none yet'}.`
  return 'I can summarize projects, count open tasks, or draft tasks for a project from its board.'
}

export default function Assistant() {
  const { workspace } = useStore()
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([{ from: 'pip', text: "Hi, I'm Pip, Corkboard's AI assistant. Ask me about your projects." }])

  const send = (event) => {
    event.preventDefault()
    if (!question.trim()) return
    setMessages((list) => [...list, { from: 'you', text: question }, { from: 'pip', text: reply(question, workspace) }])
    track('Assistant Question Asked')
    setQuestion('')
  }

  return (
    <>
      <PageHeader title="Ask Pip" subtitle="An AI assistant that answers questions about your work." />
      <section className="card chat" id="pip-chat">
        {messages.map((message, index) => (
          <p key={index} className={`bubble ${message.from}`}>
            {message.text}
          </p>
        ))}
        <form className="inline-form" onSubmit={send} id="pip-form">
          <input id="pip-input" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask Pip anything about your projects" />
          <button type="submit" className="button primary" id="pip-send">
            Send
          </button>
        </form>
      </section>
    </>
  )
}
