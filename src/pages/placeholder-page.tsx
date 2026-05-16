type PlaceholderPageProps = {
  eyebrow: string
  title: string
  description: string
}

export function PlaceholderPage({ eyebrow, title, description }: PlaceholderPageProps) {
  return (
    <div className="mc-card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-bold text-stone-950">{title}</h1>
      <p className="mt-3 max-w-2xl leading-7 text-stone-600">{description}</p>
      <div className="mt-6 rounded-md border border-dashed border-stone-300 bg-stone-50 p-5 text-sm text-stone-600">
        This screen is intentionally staged. We will connect it to Supabase in its phase instead of rushing all modules at
        once.
      </div>
    </div>
  )
}
