import { ArrowRight, BarChart3, ClipboardList, Leaf, MessageCircle, ShoppingBag, Tractor } from 'lucide-react'
import { Link } from 'react-router-dom'
import { metricsByRole, roleLabels } from '../data/mock'
import { useAuth } from '../state/auth'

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

  return (
    <div className="grid gap-6">
      <section className="rounded-lg bg-green-900 p-5 text-white md:p-7">
        <p className="text-sm font-semibold text-green-100">{roleLabels[role]} workspace</p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          {profile?.fullName ? `Hello, ${profile.fullName}` : 'Welcome to Maize Care'}
        </h1>
        <p className="mt-3 max-w-3xl leading-7 text-green-50">
          This phase gives the upgraded web system a real navigation and role foundation. The next phases will connect
          each module to Supabase tables and storage.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {metricsByRole[role].map((metric) => (
          <article key={metric.label} className="mc-card p-5">
            <p className="text-sm font-medium text-stone-500">{metric.label}</p>
            <p className="mt-2 text-3xl font-bold text-stone-950">{metric.value}</p>
            <p className="mt-1 text-sm text-stone-600">{metric.detail}</p>
          </article>
        ))}
      </section>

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
