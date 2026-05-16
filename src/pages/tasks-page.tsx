import { Bell, CheckCircle2, Plus } from 'lucide-react'
import { useState } from 'react'
import { farmTasks as initialTasks } from '../data/mock'
import { useLocalStorageState } from '../hooks/use-local-storage'
import { useAuth } from '../state/auth'
import type { FarmTask } from '../types'

export function TasksPage() {
  const { profile } = useAuth()
  const [tasks, setTasks] = useLocalStorageState<FarmTask[]>('maize-care-tasks', initialTasks)
  const [form, setForm] = useState({
    title: '',
    description: '',
    taskType: 'Pest scouting',
    dueDate: new Date().toISOString().slice(0, 10),
    reminderEnabled: true,
  })

  const mine = tasks.filter((task) => task.farmerId === profile?.id || profile?.id === 'demo-farmer')

  function addTask() {
    if (!profile || !form.title) return
    setTasks([
      {
        id: crypto.randomUUID(),
        farmerId: profile.id,
        completed: false,
        createdAt: new Date().toISOString(),
        ...form,
      },
      ...tasks,
    ])
    setForm({ ...form, title: '', description: '' })
  }

  function toggleTask(id: string) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  return (
    <div className="grid gap-5">
      <section className="mc-card p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">Farm tasks</p>
        <h1 className="mt-2 text-3xl font-bold text-stone-950">Plan field work before it is forgotten</h1>
        <p className="mt-2 text-sm text-stone-600">Track planting, fertilizer, spraying, weeding, irrigation, and harvesting activities.</p>
      </section>

      {profile?.role === 'FARMER' ? (
        <section className="mc-card p-5">
          <h2 className="text-lg font-bold text-stone-950">Add task</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <input className="mc-input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <select className="mc-input" value={form.taskType} onChange={(e) => setForm({ ...form, taskType: e.target.value })}>
              {['Planting', 'Fertilizer', 'Pest scouting', 'Spraying', 'Weeding', 'Irrigation', 'Harvesting'].map((item) => <option key={item}>{item}</option>)}
            </select>
            <input className="mc-input" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            <label className="flex items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2.5 text-sm">
              <input type="checkbox" checked={form.reminderEnabled} onChange={(e) => setForm({ ...form, reminderEnabled: e.target.checked })} />
              Reminder
            </label>
            <textarea className="mc-input md:col-span-4" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <button className="mc-button mc-button-primary mt-4" onClick={addTask}><Plus size={16} /> Add task</button>
        </section>
      ) : null}

      <section className="grid gap-3">
        {mine.map((task) => {
          const overdue = !task.completed && task.dueDate < new Date().toISOString().slice(0, 10)
          return (
            <article key={task.id} className="mc-card flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className={`font-bold ${task.completed ? 'text-stone-400 line-through' : 'text-stone-950'}`}>{task.title}</h2>
                  {task.reminderEnabled ? <Bell size={15} className="text-green-800" /> : null}
                </div>
                <p className="text-sm text-stone-600">{task.taskType} - due {task.dueDate}</p>
                <p className="mt-1 text-sm text-stone-500">{task.description}</p>
                {overdue ? <p className="mt-1 text-sm font-semibold text-red-700">Overdue</p> : null}
              </div>
              {profile?.role === 'FARMER' ? (
                <button className="mc-button mc-button-secondary" onClick={() => toggleTask(task.id)}>
                  <CheckCircle2 size={16} /> {task.completed ? 'Reopen' : 'Complete'}
                </button>
              ) : null}
            </article>
          )
        })}
      </section>
    </div>
  )
}
