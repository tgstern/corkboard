import { useState } from 'react'
import { PageHeader } from '../shell.jsx'
import { useStore } from '../store.jsx'
import { track, trackAgent } from '../track.js'

const AGENT_ID = 'Sq9cHhiI_l00jtqmzLE1GihVf3c'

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
  const [conversationId] = useState(() => crypto.randomUUID())
  const [messages, setMessages] = useState([{ from: 'pip', text: "Hi, I'm Pip, Corkboard's AI assistant. Ask me about your projects." }])

  const send = (event) => {
    event.preventDefault()
    if (!question.trim()) return
    const promptId = crypto.randomUUID()
    trackAgent('prompt', { agentId: AGENT_ID, conversationId, messageId: promptId, content: question, suggestedPrompt: false, fileUploaded: false })
    const answer = reply(question, workspace)
    const responseId = crypto.randomUUID()
    setMessages((list) => [...list, { id: promptId, from: 'you', text: question }, { id: responseId, from: 'pip', text: answer }])
    trackAgent('agent_response', { agentId: AGENT_ID, conversationId, messageId: responseId, content: answer, toolsUsed: [] })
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
