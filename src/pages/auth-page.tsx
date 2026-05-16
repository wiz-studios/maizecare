import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, ArrowRight, CheckCircle2, Leaf, ShieldCheck, Sprout, Tractor } from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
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

function friendlyAuthError(error: unknown) {
  const message = error instanceof Error ? error.message : 'Authentication failed. Please try again.'
  const lower = message.toLowerCase()

  if (lower.includes('rate limit')) {
    return 'Supabase has temporarily limited new signup emails for this project. If you already created the account, switch to Login. Otherwise wait a few minutes before trying again.'
  }

  if (lower.includes('invalid login') || lower.includes('invalid credentials')) {
    return 'The email or password is incorrect. Check the details or create a new account.'
  }

  if (lower.includes('email not confirmed')) {
    return 'Please confirm your email using the link Supabase sent, then log in.'
  }

  return message
}

const roleSummaries: Record<UserRole, string> = {
  FARMER: 'Farm operations',
  CUSTOMER: 'Buy maize',
  ADMIN: 'Manage platform',
}

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')
  const { profile, signIn, signUp, isLoading, isDemoMode } = useAuth()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<AuthForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      phone: '',
      county: 'Kericho',
      role: 'FARMER',
    },
  })
  const selectedRole = useWatch({ control, name: 'role' })
  const isRateLimitError = formError.toLowerCase().includes('limited new signup emails')

  if (profile) {
    return <Navigate to="/app" replace />
  }

  async function onSubmit(values: AuthForm) {
    setFormError('')
    setNotice('')
    try {
      if (mode === 'login') {
        await signIn(values.email, values.password, values.role as UserRole)
        navigate('/app')
      } else {
        const result = await signUp(values)
        if (result === 'CONFIRM_EMAIL') {
          setNotice('Account created. Check your email for the Supabase confirmation link, then return here to log in.')
          setMode('login')
          return
        }
        navigate('/app')
      }
    } catch (error) {
      setFormError(friendlyAuthError(error))
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f5ec] text-stone-950 lg:h-screen lg:overflow-hidden">
      <section className="grid min-h-screen lg:h-screen lg:grid-cols-[minmax(380px,0.82fr)_minmax(600px,1.18fr)]">
        <div className="relative hidden overflow-hidden bg-[#0d4f29] px-10 py-9 text-white lg:flex lg:flex-col">
          <div className="absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_20%_100%,rgba(255,255,255,0.18),transparent_35%),linear-gradient(180deg,transparent,#07381d)]" />
          <div className="relative z-10 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-white/12">
              <Sprout size={24} />
            </span>
            <div>
              <p className="text-xl font-bold">Maize Care</p>
              <p className="text-xs uppercase tracking-[0.22em] text-green-100">Farmer operations platform</p>
            </div>
          </div>

          <div className="relative z-10 my-auto max-w-xl py-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime-200">Maize production support</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight xl:text-5xl">Manage the season from field decisions to market sales.</h1>
            <p className="mt-5 text-base leading-7 text-green-50">
              Disease guidance, produce listings, machinery requests, profit tracking, tasks, and admin support in one
              mobile-ready web app.
            </p>
            <div className="mt-7 grid gap-3">
              {[
                ['Live Supabase backend', ShieldCheck],
                ['Farmer, customer, and admin roles', Leaf],
                ['Machinery and marketplace workflows', Tractor],
              ].map(([label, Icon]) => (
                <div key={label as string} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/10 px-4 py-3">
                  <Icon size={18} />
                  <span className="text-sm font-semibold">{label as string}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-start justify-center overflow-y-auto px-4 py-5 sm:px-6 lg:h-screen lg:items-center lg:px-10">
          <div className="w-full max-w-[620px]">
            <div className="mb-4 lg:hidden">
              <p className="text-2xl font-bold text-green-900">Maize Care</p>
              <p className="mt-1 text-sm text-stone-600">Farmer operations platform</p>
            </div>

            <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-[0_24px_80px_rgba(28,36,28,0.10)] sm:p-5">
              <div className="grid grid-cols-2 rounded-lg bg-stone-100 p-1">
                {(['login', 'register'] as const).map((item) => (
                  <button
                    key={item}
                    className={`rounded-md px-3 py-2.5 text-sm font-semibold capitalize transition ${
                      mode === item ? 'bg-white text-green-900 shadow-sm' : 'text-stone-500 hover:text-stone-800'
                    }`}
                    onClick={() => {
                      setMode(item)
                      setFormError('')
                      setNotice('')
                    }}
                    type="button"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">
                  {mode === 'login' ? 'Secure access' : 'New workspace'}
                </p>
                <h2 className="mt-1.5 text-2xl font-bold text-stone-950">
                  {mode === 'login' ? 'Welcome back' : 'Create your account'}
                </h2>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {mode === 'login'
                    ? 'Log in with your Supabase account to continue to your role-based workspace.'
                    : 'Create one account and choose the role that matches how you will use Maize Care.'}
                </p>
              </div>

              {isDemoMode ? (
                <div className="mt-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                  <AlertCircle className="mt-0.5 shrink-0" size={18} />
                  <p>Demo mode is active because Supabase environment variables are not configured.</p>
                </div>
              ) : null}

              {notice ? (
                <div className="mt-5 flex gap-3 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-900">
                  <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
                  <p>{notice}</p>
                </div>
              ) : null}

              <form className="mt-5 grid gap-3.5" onSubmit={handleSubmit(onSubmit)}>
                {mode === 'register' ? (
                  <label className="grid gap-1.5">
                    <span className="mc-label">Full name</span>
                    <input className="mc-input h-11" autoComplete="name" {...register('fullName')} />
                    {errors.fullName ? <span className="text-xs text-red-700">{errors.fullName.message}</span> : null}
                  </label>
                ) : null}

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-1.5">
                    <span className="mc-label">Email</span>
                    <input className="mc-input h-11" type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
                    {errors.email ? <span className="text-xs text-red-700">{errors.email.message}</span> : null}
                  </label>
                  <label className="grid gap-1.5">
                    <span className="mc-label">Password</span>
                    <input className="mc-input h-11" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="Minimum 6 characters" {...register('password')} />
                    {errors.password ? <span className="text-xs text-red-700">{errors.password.message}</span> : null}
                  </label>
                </div>

                <div>
                  <span className="mc-label">Role</span>
                  <div className="mt-2 grid gap-2 md:grid-cols-3">
                    {(Object.entries(roleLabels) as Array<[UserRole, string]>).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={`rounded-lg border px-3 py-2.5 text-left transition ${
                          selectedRole === value
                            ? 'border-green-700 bg-green-50 text-green-950'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                        }`}
                        onClick={() => setValue('role', value, { shouldValidate: true })}
                      >
                        <span className="text-sm font-bold">{label}</span>
                        <span className="block text-xs text-stone-500">{roleSummaries[value]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-1.5">
                    <span className="mc-label">County</span>
                    <select className="mc-input h-11" {...register('county')}>
                      {counties.map((county) => (
                        <option key={county}>{county}</option>
                      ))}
                    </select>
                  </label>
                  <label className="grid gap-1.5">
                    <span className="mc-label">Phone</span>
                    <input className="mc-input h-11" autoComplete="tel" placeholder="+254..." {...register('phone')} />
                  </label>
                </div>

                {formError ? (
                  <div className="flex gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                    <AlertCircle className="mt-0.5 shrink-0" size={18} />
                    <div>
                      <p>{formError}</p>
                      {isRateLimitError ? (
                        <button
                          type="button"
                          className="mt-2 text-sm font-bold text-red-900 underline underline-offset-4"
                          onClick={() => {
                            setMode('login')
                            setFormError('')
                          }}
                        >
                          Switch to login
                        </button>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <button className="mc-button mc-button-primary h-11 w-full text-base" disabled={isLoading}>
                  {isLoading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
                  {!isLoading ? <ArrowRight size={18} /> : null}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
