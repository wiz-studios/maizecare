import { Send } from 'lucide-react'
import { useMemo, useState } from 'react'
import { chatMessages as initialMessages, chatThreads as initialThreads } from '../data/mock'
import { useLocalStorageState } from '../hooks/use-local-storage'
import { useAuth } from '../state/auth'
import type { ChatMessage, ChatThread } from '../types'

export function ChatPage() {
  const { profile } = useAuth()
  const [threads, setThreads] = useLocalStorageState<ChatThread[]>('maize-care-chat-threads', initialThreads)
  const [messages, setMessages] = useLocalStorageState<ChatMessage[]>('maize-care-chat-messages', initialMessages)
  const visibleThreads = profile?.role === 'ADMIN' ? threads : threads.filter((thread) => thread.farmerId === profile?.id || profile?.id === 'demo-farmer')
  const [activeThreadId, setActiveThreadId] = useState(visibleThreads[0]?.id ?? '')
  const [draft, setDraft] = useState('')
  const activeThread = visibleThreads.find((thread) => thread.id === activeThreadId) ?? visibleThreads[0]
  const threadMessages = useMemo(
    () => messages.filter((message) => message.threadId === activeThread?.id),
    [activeThread?.id, messages],
  )

  function ensureFarmerThread() {
    if (!profile) return null
    const existing = threads.find((thread) => thread.farmerId === profile.id)
    if (existing) return existing
    const thread: ChatThread = {
      id: crypto.randomUUID(),
      farmerId: profile.id,
      farmerName: profile.fullName,
      subject: 'Support request',
      updatedAt: new Date().toISOString(),
      unreadForAdmin: 0,
      unreadForFarmer: 0,
    }
    setThreads([thread, ...threads])
    setActiveThreadId(thread.id)
    return thread
  }

  function sendMessage() {
    if (!profile || !draft.trim()) return
    const thread = activeThread ?? ensureFarmerThread()
    if (!thread) return
    const message: ChatMessage = {
      id: crypto.randomUUID(),
      threadId: thread.id,
      senderId: profile.id,
      senderName: profile.fullName,
      message: draft.trim(),
      createdAt: new Date().toISOString(),
    }
    setMessages([...messages, message])
    setThreads(
      threads.map((item) =>
        item.id === thread.id
          ? {
              ...item,
              updatedAt: new Date().toISOString(),
              unreadForAdmin: profile.role === 'ADMIN' ? item.unreadForAdmin : item.unreadForAdmin + 1,
              unreadForFarmer: profile.role === 'ADMIN' ? item.unreadForFarmer + 1 : item.unreadForFarmer,
            }
          : item,
      ),
    )
    setDraft('')
  }

  return (
    <div className="grid gap-5">
      <section className="mc-card p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">Support chat</p>
        <h1 className="mt-2 text-3xl font-bold text-stone-950">Admin and farmer communication</h1>
        <p className="mt-2 text-sm text-stone-600">Demo chat persists locally now. Supabase Realtime will use the same thread/message model.</p>
      </section>

      {profile?.role === 'FARMER' && visibleThreads.length === 0 ? (
        <button className="mc-button mc-button-primary w-fit" onClick={ensureFarmerThread}>Start support chat</button>
      ) : null}

      <section className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <aside className="mc-card overflow-hidden">
          <div className="border-b border-stone-200 p-4">
            <h2 className="font-bold text-stone-950">{profile?.role === 'ADMIN' ? 'Farmer inbox' : 'My support thread'}</h2>
          </div>
          <div className="divide-y divide-stone-200">
            {visibleThreads.map((thread) => (
              <button
                key={thread.id}
                className={`block w-full p-4 text-left ${thread.id === activeThread?.id ? 'bg-green-50' : 'bg-white hover:bg-stone-50'}`}
                onClick={() => setActiveThreadId(thread.id)}
              >
                <p className="font-semibold">{thread.farmerName}</p>
                <p className="text-sm text-stone-600">{thread.subject}</p>
              </button>
            ))}
          </div>
        </aside>

        <div className="mc-card flex min-h-[520px] flex-col">
          <div className="border-b border-stone-200 p-4">
            <h2 className="font-bold text-stone-950">{activeThread?.subject ?? 'No thread selected'}</h2>
          </div>
          <div className="flex-1 space-y-3 overflow-auto p-4">
            {threadMessages.map((message) => {
              const mine = message.senderId === profile?.id
              return (
                <div key={message.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-lg px-4 py-3 ${mine ? 'bg-green-800 text-white' : 'bg-stone-100 text-stone-800'}`}>
                    <p className="text-xs font-semibold opacity-80">{message.senderName}</p>
                    <p className="mt-1 text-sm leading-6">{message.message}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="border-t border-stone-200 p-4">
            <div className="flex gap-2">
              <input className="mc-input" placeholder="Type a message" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage()} />
              <button className="mc-button mc-button-primary" onClick={sendMessage}><Send size={16} /> Send</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
