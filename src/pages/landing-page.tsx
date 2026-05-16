import { ArrowRight, Leaf, ShieldCheck, Smartphone, Tractor } from 'lucide-react'
import { Link } from 'react-router-dom'

const features = [
  { icon: Leaf, title: 'Pest and disease guidance', text: 'Clear symptoms, stages, prevention, and control actions.' },
  { icon: Tractor, title: 'Machinery access', text: 'A structured path for farmers to request farm equipment.' },
  { icon: ShieldCheck, title: 'Supabase foundation', text: 'Auth, storage, database, realtime, and RLS-ready design.' },
  { icon: Smartphone, title: 'Mobile web first', text: 'Runs in a browser and can later become installable as a PWA.' },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f6f7ef] text-stone-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <div>
          <p className="text-xl font-bold text-green-900">Maize Care</p>
          <p className="text-xs uppercase tracking-[0.22em] text-stone-500">Upgraded web rebuild</p>
        </div>
        <Link className="mc-button mc-button-primary" to="/auth">
          Open app <ArrowRight size={16} />
        </Link>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-green-800">For Kenyan maize farmers</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-stone-950 md:text-6xl">
              A practical farming platform rebuilt for the web.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-650">
              Maize Care now starts as a lightweight responsive web app: farmer support, produce market,
              machinery access, profit tracking, task planning, and admin support in one system.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="mc-button mc-button-primary" to="/auth">
                Start phase preview <ArrowRight size={16} />
              </Link>
              <a className="mc-button mc-button-secondary" href="#features">
                View modules
              </a>
            </div>
          </div>

          <div className="mc-card overflow-hidden">
            <div className="bg-green-900 p-5 text-white">
              <p className="text-sm text-green-100">Phase 1 and 2</p>
              <h2 className="mt-2 text-2xl font-semibold">Foundation and role dashboards</h2>
            </div>
            <div className="grid gap-4 p-5">
              {['Farmer dashboard', 'Customer marketplace shell', 'Admin management shell'].map((item) => (
                <div key={item} className="rounded-md border border-stone-200 bg-stone-50 p-4">
                  <p className="font-semibold text-stone-850">{item}</p>
                  <p className="mt-1 text-sm text-stone-600">Ready for Supabase-backed module implementation.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="border-t border-stone-200 bg-white py-10">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-lg border border-stone-200 p-5">
                <feature.icon className="text-green-800" size={24} />
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
