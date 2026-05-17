import { ArrowRight, BarChart3, CalendarDays, ClipboardList, Leaf, MessageCircle, Plus, ShoppingBag, Tractor } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { farmRecords as initialFarmRecords, farmTasks as initialTasks, farmTransactions as initialTransactions, metricsByRole, roleLabels } from '../data/mock'
import { useLocalStorageState } from '../hooks/use-local-storage'
import { useAuth } from '../state/auth'
import type { FarmRecord } from '../types'

const actions = {
  FARMER: [
    { to: '/app/diseases', label: 'Identify pests', icon: Leaf },
    { to: '/app/market', label: 'Post produce', icon: ShoppingBag },
    { to: '/app/machinery', label: 'Hire machinery', icon: Tractor },
    { to: '/app/profits', label: 'Track profit', icon: BarChart3 },
    { to: '/app/tasks', label: 'Plan tasks', icon: ClipboardList },
    { to: '/app/chat', label: 'Ask admin', icon: MessageCircle },
  ],
  CUSTOMER: [
    { to: '/app/market', label: 'Browse maize', icon: ShoppingBag },
    { to: '/app/diseases', label: 'Read guides', icon: Leaf },
    { to: '/app/chat', label: 'Support', icon: MessageCircle },
  ],
  ADMIN: [
    { to: '/app/diseases', label: 'Manage guides', icon: Leaf },
    { to: '/app/machinery', label: 'Manage machinery', icon: Tractor },
    { to: '/app/chat', label: 'Support inbox', icon: MessageCircle },
  ],
}

export function DashboardPage() {
  const { profile } = useAuth()
  const role = profile?.role ?? 'FARMER'
  const [farmRecords, setFarmRecords] = useLocalStorageState<FarmRecord[]>('maize-care-farm-records', initialFarmRecords)
  const [tasks] = useLocalStorageState('maize-care-tasks', initialTasks)
  const [transactions] = useLocalStorageState('maize-care-transactions', initialTransactions)
  const [recordForm, setRecordForm] = useState({
    farmName: '',
    farmSizeAcres: 0,
    plantingDate: '',
    fertilizerDate: '',
    pesticideDate: '',
    expectedHarvestDate: '',
    season: '2026 Long rains',
    notes: '',
  })

  const farmerRecords = farmRecords.filter((record) => record.farmerId === profile?.id || profile?.id === 'demo-farmer')
  const upcomingTasks = tasks
    .filter((task) => (task.farmerId === profile?.id || profile?.id === 'demo-farmer') && !task.completed)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4)
  const farmerTransactions = transactions.filter((item) => item.farmerId === profile?.id || profile?.id === 'demo-farmer')
  const finance = useMemo(() => {
    const income = farmerTransactions.filter((item) => item.type === 'INCOME').reduce((sum, item) => sum + item.amount, 0)
    const expenses = farmerTransactions.filter((item) => item.type === 'EXPENSE').reduce((sum, item) => sum + item.amount, 0)
    return { income, expenses, profit: income - expenses }
  }, [farmerTransactions])

  function addFarmRecord() {
    if (!profile || !recordForm.farmName || !recordForm.farmSizeAcres || !recordForm.plantingDate) return
    setFarmRecords([
      {
        id: crypto.randomUUID(),
        farmerId: profile.id,
        ...recordForm,
        farmSizeAcres: Number(recordForm.farmSizeAcres),
        createdAt: new Date().toISOString(),
      },
      ...farmRecords,
    ])
    setRecordForm({
      farmName: '',
      farmSizeAcres: 0,
      plantingDate: '',
      fertilizerDate: '',
      pesticideDate: '',
      expectedHarvestDate: '',
      season: '2026 Long rains',
      notes: '',
    })
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-lg bg-green-900 p-5 text-white md:p-7">
        <p className="text-sm font-semibold text-green-100">{roleLabels[role]} workspace</p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          {profile?.fullName ? `Hello, ${profile.fullName}` : 'Welcome to Maize Care'}
        </h1>
        <p className="mt-3 max-w-3xl leading-7 text-green-50">
          Track farm records, reminders, markets, pests, machinery, and seasonal performance from one workspace.
        </p>
      </section>

      {role === 'FARMER' ? (
        <>
          <section className="grid gap-4 md:grid-cols-4">
            <article className="mc-card p-5">
              <p className="text-sm font-medium text-stone-500">Registered farm area</p>
              <p className="mt-2 text-3xl font-bold text-stone-950">
                {farmerRecords.reduce((sum, item) => sum + item.farmSizeAcres, 0).toLocaleString()} acres
              </p>
            </article>
            <article className="mc-card p-5">
              <p className="text-sm font-medium text-stone-500">Open reminders</p>
              <p className="mt-2 text-3xl font-bold text-stone-950">{upcomingTasks.length}</p>
            </article>
            <article className="mc-card p-5">
              <p className="text-sm font-medium text-stone-500">Season expenses</p>
              <p className="mt-2 text-3xl font-bold text-stone-950">KSh {finance.expenses.toLocaleString()}</p>
            </article>
            <article className="mc-card p-5">
              <p className="text-sm font-medium text-stone-500">Net position</p>
              <p className="mt-2 text-3xl font-bold text-stone-950">KSh {finance.profit.toLocaleString()}</p>
            </article>
          </section>

          <section className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
            <div className="mc-card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-stone-950">Farm records</h2>
                <CalendarDays className="text-green-800" size={20} />
              </div>
              <div className="mt-4 grid gap-3">
                {farmerRecords.map((record) => (
                  <div key={record.id} className="rounded-lg border border-stone-200 bg-stone-50 p-4">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="font-bold text-stone-950">{record.farmName}</p>
                        <p className="text-sm text-stone-600">{record.farmSizeAcres} acres - {record.season}</p>
                      </div>
                      <p className="text-sm font-semibold text-green-900">Harvest: {record.expectedHarvestDate || 'Not set'}</p>
                    </div>
                    <div className="mt-3 grid gap-2 text-sm text-stone-600 md:grid-cols-3">
                      <p>Planted: {record.plantingDate || 'Not set'}</p>
                      <p>Fertilizer: {record.fertilizerDate || 'Not set'}</p>
                      <p>Spray: {record.pesticideDate || 'Not set'}</p>
                    </div>
                    {record.notes ? <p className="mt-3 text-sm text-stone-500">{record.notes}</p> : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="mc-card p-5">
              <h2 className="text-lg font-bold text-stone-950">Add farm record</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <input className="mc-input" placeholder="Farm name" value={recordForm.farmName} onChange={(e) => setRecordForm({ ...recordForm, farmName: e.target.value })} />
                <input className="mc-input" type="number" placeholder="Farm size acres" value={recordForm.farmSizeAcres || ''} onChange={(e) => setRecordForm({ ...recordForm, farmSizeAcres: Number(e.target.value) })} />
                <label className="grid gap-1 text-sm text-stone-600">Planting date<input className="mc-input" type="date" value={recordForm.plantingDate} onChange={(e) => setRecordForm({ ...recordForm, plantingDate: e.target.value })} /></label>
                <label className="grid gap-1 text-sm text-stone-600">Fertilizer date<input className="mc-input" type="date" value={recordForm.fertilizerDate} onChange={(e) => setRecordForm({ ...recordForm, fertilizerDate: e.target.value })} /></label>
                <label className="grid gap-1 text-sm text-stone-600">Pesticide date<input className="mc-input" type="date" value={recordForm.pesticideDate} onChange={(e) => setRecordForm({ ...recordForm, pesticideDate: e.target.value })} /></label>
                <label className="grid gap-1 text-sm text-stone-600">Expected harvest<input className="mc-input" type="date" value={recordForm.expectedHarvestDate} onChange={(e) => setRecordForm({ ...recordForm, expectedHarvestDate: e.target.value })} /></label>
                <input className="mc-input md:col-span-2" placeholder="Season" value={recordForm.season} onChange={(e) => setRecordForm({ ...recordForm, season: e.target.value })} />
                <textarea className="mc-input md:col-span-2" placeholder="Notes" value={recordForm.notes} onChange={(e) => setRecordForm({ ...recordForm, notes: e.target.value })} />
              </div>
              <button className="mc-button mc-button-primary mt-4" onClick={addFarmRecord}><Plus size={16} /> Save farm record</button>
            </div>
          </section>

          <section className="mc-card p-5">
            <h2 className="text-lg font-bold text-stone-950">Upcoming reminders</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="rounded-lg border border-stone-200 bg-stone-50 p-4">
                  <p className="font-semibold text-stone-950">{task.title}</p>
                  <p className="mt-1 text-sm text-stone-600">{task.taskType}</p>
                  <p className="mt-3 text-sm font-semibold text-green-900">Due {task.dueDate}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {role !== 'FARMER' ? <section className="grid gap-4 md:grid-cols-3">
        {metricsByRole[role].map((metric) => (
          <article key={metric.label} className="mc-card p-5">
            <p className="text-sm font-medium text-stone-500">{metric.label}</p>
            <p className="mt-2 text-3xl font-bold text-stone-950">{metric.value}</p>
            <p className="mt-1 text-sm text-stone-600">{metric.detail}</p>
          </article>
        ))}
      </section> : null}

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-950">Quick actions</h2>
          <p className="text-sm text-stone-500">Role-aware</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {actions[role].map((action) => (
            <Link key={action.to} to={action.to} className="mc-card group flex items-center justify-between p-4">
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-green-50 text-green-800">
                  <action.icon size={20} />
                </span>
                <span className="font-semibold">{action.label}</span>
              </span>
              <ArrowRight className="text-stone-400 transition group-hover:translate-x-1 group-hover:text-green-800" size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="mc-card p-5">
          <h2 className="text-lg font-bold text-stone-950">Phase roadmap</h2>
          <div className="mt-4 grid gap-3">
            {[
              ['Phase 1', 'App foundation, Supabase client, routing, and responsive shell.'],
              ['Phase 2', 'Auth-ready role flow and dashboards.'],
              ['Phase 3', 'Disease library and admin management.'],
              ['Phase 4', 'Marketplace and machinery workflows.'],
              ['Phase 5', 'Profit, tasks, realtime chat, PWA, and hardening.'],
            ].map(([phase, text]) => (
              <div key={phase} className="rounded-md bg-stone-50 p-3">
                <p className="text-sm font-semibold text-green-900">{phase}</p>
                <p className="mt-1 text-sm text-stone-600">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mc-card p-5">
          <h2 className="text-lg font-bold text-stone-950">Supabase status</h2>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` when the Supabase project is ready. Until
            then, demo mode lets us keep building and testing the UI.
          </p>
        </div>
      </section>
    </div>
  )
}
