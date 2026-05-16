import {
  BarChart3,
  ClipboardList,
  Home,
  Leaf,
  LogOut,
  MessageCircle,
  ShoppingBag,
  Tractor,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { roleLabels } from '../data/mock'
import { useAuth } from '../state/auth'

const navItems = [
  { to: '/app', label: 'Home', icon: Home, end: true },
  { to: '/app/diseases', label: 'Diseases', icon: Leaf },
  { to: '/app/market', label: 'Market', icon: ShoppingBag },
  { to: '/app/machinery', label: 'Machinery', icon: Tractor },
  { to: '/app/profits', label: 'Profits', icon: BarChart3 },
  { to: '/app/tasks', label: 'Tasks', icon: ClipboardList },
  { to: '/app/chat', label: 'Chat', icon: MessageCircle },
]

export function AppShell() {
  const { profile, signOut, isDemoMode } = useAuth()

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-stone-200 bg-white px-4 py-5 lg:block">
        <div>
          <p className="text-xl font-bold text-green-900">Maize Care</p>
          <p className="mt-1 text-sm text-stone-500">Smart maize farming platform</p>
        </div>

        <nav className="mt-8 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-green-50 text-green-900' : 'text-stone-600 hover:bg-stone-50'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute inset-x-4 bottom-5 rounded-lg border border-stone-200 bg-stone-50 p-4">
          <p className="text-sm font-semibold">{profile?.fullName}</p>
          <p className="text-xs text-stone-500">{profile ? roleLabels[profile.role] : 'User'}</p>
          {isDemoMode ? (
            <p className="mt-2 rounded-md bg-amber-100 px-2 py-1 text-xs text-amber-900">Demo mode</p>
          ) : null}
          <button className="mt-3 flex items-center gap-2 text-sm font-semibold text-stone-600" onClick={signOut}>
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/95 px-4 py-3 backdrop-blur lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-green-800">Maize Care</p>
              <p className="text-xs text-stone-500 lg:hidden">{profile ? roleLabels[profile.role] : 'Dashboard'}</p>
            </div>
            <button className="mc-button mc-button-secondary py-2 lg:hidden" onClick={signOut}>
              <LogOut size={16} />
              Exit
            </button>
          </div>
        </header>

        <main className="px-4 py-6 pb-24 lg:px-8 lg:pb-8">
          <Outlet />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-stone-200 bg-white lg:hidden">
        {navItems.slice(0, 5).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-2 py-2 text-[11px] font-medium ${
                isActive ? 'text-green-800' : 'text-stone-500'
              }`
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
