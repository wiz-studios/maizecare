import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../state/auth'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { profile, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center bg-stone-50 px-6 text-stone-700">
        <div className="mc-card max-w-sm p-6 text-center">
          <p className="text-sm font-semibold text-green-800">Loading Maize Care</p>
          <p className="mt-2 text-sm text-stone-600">Checking your session.</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return <Navigate to="/auth" replace />
  }

  return children
}
