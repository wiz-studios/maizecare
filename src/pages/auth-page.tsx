import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { counties, roleLabels } from '../data/mock'
import { useAuth } from '../state/auth'
import type { UserRole } from '../types'

const schema = z.object({
  fullName: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().min(7, 'Enter a phone number'),
  county: z.string().min(2, 'Select a county'),
  role: z.enum(['FARMER', 'CUSTOMER', 'ADMIN']),
})

type AuthForm = z.infer<typeof schema>

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [formError, setFormError] = useState('')
  const { profile, signIn, signUp, isLoading, isDemoMode } = useAuth()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: 'Demo Farmer',
      email: 'farmer@maizecare.test',
      password: 'password123',
      phone: '+254700000000',
      county: 'Kericho',
      role: 'FARMER',
    },
  })

  if (profile) {
    return <Navigate to="/app" replace />
  }

  async function onSubmit(values: AuthForm) {
    setFormError('')
    try {
      if (mode === 'login') {
        await signIn(values.email, values.password, values.role as UserRole)
      } else {
        await signUp(values)
      }
      navigate('/app')
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Authentication failed')
    }
  }

  return (
    <div className="grid min-h-screen bg-stone-50 px-4 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-0 lg:py-0">
      <section className="hidden bg-green-900 px-10 py-12 text-white lg:block">
        <p className="text-xl font-bold">Maize Care</p>
        <h1 className="mt-16 max-w-xl text-5xl font-bold leading-tight">Role-based access for the upgraded platform.</h1>
        <p className="mt-5 max-w-lg text-lg leading-8 text-green-50">
          This phase supports demo login immediately and switches to Supabase Auth when credentials are added.
        </p>
      </section>

      <section className="flex items-center justify-center">
        <div className="mc-card w-full max-w-xl p-5 md:p-7">
          <div className="flex rounded-md bg-stone-100 p-1">
            {(['login', 'register'] as const).map((item) => (
              <button
                key={item}
                className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold capitalize ${
                  mode === item ? 'bg-white text-green-900 shadow-sm' : 'text-stone-500'
                }`}
                onClick={() => setMode(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-6">
            <h2 className="text-2xl font-bold text-stone-950">{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
            <p className="mt-2 text-sm text-stone-600">
              Choose a role to preview the correct dashboard. Supabase credentials are optional during local development.
            </p>
          </div>

          {isDemoMode ? (
            <div className="mt-5 flex gap-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              <AlertCircle className="mt-0.5 shrink-0" size={18} />
              <p>Demo mode is active because `.env` does not contain Supabase credentials yet.</p>
            </div>
          ) : null}

          <form className="mt-6 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
            {mode === 'register' ? (
              <label className="grid gap-1.5">
                <span className="mc-label">Full name</span>
                <input className="mc-input" {...register('fullName')} />
                {errors.fullName ? <span className="text-xs text-red-700">{errors.fullName.message}</span> : null}
              </label>
            ) : null}

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="mc-label">Email</span>
                <input className="mc-input" type="email" {...register('email')} />
                {errors.email ? <span className="text-xs text-red-700">{errors.email.message}</span> : null}
              </label>
              <label className="grid gap-1.5">
                <span className="mc-label">Password</span>
                <input className="mc-input" type="password" {...register('password')} />
                {errors.password ? <span className="text-xs text-red-700">{errors.password.message}</span> : null}
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="grid gap-1.5">
                <span className="mc-label">Role</span>
                <select className="mc-input" {...register('role')}>
                  {Object.entries(roleLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5">
                <span className="mc-label">County</span>
                <select className="mc-input" {...register('county')}>
                  {counties.map((county) => (
                    <option key={county}>{county}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5">
                <span className="mc-label">Phone</span>
                <input className="mc-input" {...register('phone')} />
              </label>
            </div>

            {formError ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{formError}</p> : null}

            <button className="mc-button mc-button-primary w-full" disabled={isLoading}>
              {isLoading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
