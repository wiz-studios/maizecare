import type { Session } from '@supabase/supabase-js'
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import type { Profile, UserRole } from '../types'

type AuthContextValue = {
  profile: Profile | null
  session: Session | null
  isLoading: boolean
  isDemoMode: boolean
  signIn: (email: string, password: string, role: UserRole) => Promise<void>
  signUp: (input: SignUpInput) => Promise<void>
  signOut: () => Promise<void>
}

type SignUpInput = {
  fullName: string
  email: string
  password: string
  phone: string
  county: string
  role: UserRole
}

const AuthContext = createContext<AuthContextValue | null>(null)
const demoProfileKey = 'maize-care-demo-profile'

function demoProfile(email: string, role: UserRole, fullName = 'Demo User'): Profile {
  return {
    id: `demo-${role.toLowerCase()}`,
    fullName,
    email,
    phone: '+254 700 000 000',
    county: 'Kericho',
    role,
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const loadProfile = useCallback(async (activeSession: Session | null) => {
    if (!activeSession?.user || !supabase) {
      return null
    }

    const { data } = await supabase
      .from('profiles')
      .select('id, full_name, email, phone, county, role')
      .eq('id', activeSession.user.id)
      .single()

    if (!data) {
      return null
    }

    return {
      id: data.id,
      fullName: data.full_name,
      email: data.email,
      phone: data.phone,
      county: data.county,
      role: data.role,
    } satisfies Profile
  }, [])

  useEffect(() => {
    async function initialise() {
      if (!isSupabaseConfigured || !supabase) {
        const stored = localStorage.getItem(demoProfileKey)
        if (stored) {
          setProfile(JSON.parse(stored) as Profile)
        }
        setIsLoading(false)
        return
      }

      const { data } = await supabase.auth.getSession()
      setSession(data.session)
      setProfile(await loadProfile(data.session))
      setIsLoading(false)

      const { data: listener } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
        setSession(nextSession)
        setProfile(await loadProfile(nextSession))
      })

      return () => listener.subscription.unsubscribe()
    }

    void initialise()
  }, [loadProfile])

  const signIn = useCallback(
    async (email: string, password: string, role: UserRole) => {
      setIsLoading(true)
      try {
        if (!isSupabaseConfigured || !supabase) {
          const nextProfile = demoProfile(email, role)
          localStorage.setItem(demoProfileKey, JSON.stringify(nextProfile))
          setProfile(nextProfile)
          return
        }

        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        setSession(data.session)
        setProfile((await loadProfile(data.session)) ?? demoProfile(email, role))
      } finally {
        setIsLoading(false)
      }
    },
    [loadProfile],
  )

  const signUp = useCallback(
    async (input: SignUpInput) => {
      setIsLoading(true)
      try {
        if (!isSupabaseConfigured || !supabase) {
          const nextProfile = demoProfile(input.email, input.role, input.fullName)
          localStorage.setItem(demoProfileKey, JSON.stringify(nextProfile))
          setProfile(nextProfile)
          return
        }

        const { data, error } = await supabase.auth.signUp({
          email: input.email,
          password: input.password,
        })
        if (error) throw error

        const userId = data.user?.id
        if (!userId) throw new Error('Supabase did not return a user id.')

        const { error: profileError } = await supabase.from('profiles').insert({
          id: userId,
          full_name: input.fullName,
          email: input.email,
          phone: input.phone,
          county: input.county,
          role: input.role,
        })
        if (profileError) throw profileError

        setProfile({
          id: userId,
          fullName: input.fullName,
          email: input.email,
          phone: input.phone,
          county: input.county,
          role: input.role,
        })
      } finally {
        setIsLoading(false)
      }
    },
    [],
  )

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut()
    }
    localStorage.removeItem(demoProfileKey)
    setProfile(null)
    setSession(null)
  }, [])

  const value = useMemo(
    () => ({
      profile,
      session,
      isLoading,
      isDemoMode: !isSupabaseConfigured,
      signIn,
      signUp,
      signOut,
    }),
    [isLoading, profile, session, signIn, signOut, signUp],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
