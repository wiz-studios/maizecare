import { Phone, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { counties, produceListings as initialListings } from '../data/mock'
import { useLocalStorageState } from '../hooks/use-local-storage'
import { useAuth } from '../state/auth'
import type { ProduceListing } from '../types'

type ProduceForm = Pick<
  ProduceListing,
  'county' | 'locationDescription' | 'maizeVariety' | 'quantityKg' | 'pricePerKg' | 'pricingMode' | 'moistureLevel' | 'description'
>

const emptyForm: ProduceForm = {
  county: 'Kericho',
  locationDescription: '',
  maizeVariety: '',
  quantityKg: 0,
  pricePerKg: 0,
  pricingMode: 'PER_KG',
  moistureLevel: '',
  description: '',
}

export function MarketplacePage() {
  const { profile } = useAuth()
  const [listings, setListings] = useLocalStorageState<ProduceListing[]>('maize-care-produce', initialListings)
  const [query, setQuery] = useState('')
  const [county, setCounty] = useState('ALL')
  const [form, setForm] = useState<ProduceForm>(emptyForm)

  const filtered = useMemo(
    () =>
      listings.filter((listing) => {
        const text = `${listing.maizeVariety} ${listing.county} ${listing.locationDescription}`.toLowerCase()
        return (
          listing.status === 'ACTIVE' &&
          text.includes(query.toLowerCase()) &&
          (county === 'ALL' || listing.county === county)
        )
      }),
    [county, listings, query],
  )

  function addListing() {
    if (!profile || !form.maizeVariety || !form.quantityKg || !form.pricePerKg) return
    const listing: ProduceListing = {
      id: crypto.randomUUID(),
      farmerId: profile.id,
      farmerName: profile.fullName,
      farmerPhone: profile.phone,
      county: form.county,
      locationDescription: form.locationDescription,
      maizeVariety: form.maizeVariety,
      quantityKg: Number(form.quantityKg),
      pricePerKg: Number(form.pricePerKg),
      pricingMode: form.pricingMode,
      moistureLevel: form.moistureLevel,
      description: form.description,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
    }
    setListings([listing, ...listings])
    setForm(emptyForm)
  }

  return (
    <div className="grid gap-5">
      <section className="mc-card p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">Marketplace</p>
        <h1 className="mt-2 text-3xl font-bold text-stone-950">Sell and find maize produce</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">
          Farmers post maize lots directly. Customers can filter by county and contact farmers without middlemen.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_220px]">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input className="mc-input pl-10" placeholder="Search variety or location" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <select className="mc-input" value={county} onChange={(e) => setCounty(e.target.value)}>
            <option value="ALL">All counties</option>
            {counties.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </section>

      {profile?.role === 'FARMER' ? (
        <section className="mc-card p-5">
          <h2 className="text-lg font-bold text-stone-950">Create produce listing</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <input className="mc-input" placeholder="Variety" value={form.maizeVariety} onChange={(e) => setForm({ ...form, maizeVariety: e.target.value })} />
            <select className="mc-input" value={form.county} onChange={(e) => setForm({ ...form, county: e.target.value })}>
              {counties.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <input className="mc-input" placeholder="Quantity kg" type="number" value={form.quantityKg || ''} onChange={(e) => setForm({ ...form, quantityKg: Number(e.target.value) })} />
            <input className="mc-input" placeholder="Price per kg" type="number" value={form.pricePerKg || ''} onChange={(e) => setForm({ ...form, pricePerKg: Number(e.target.value) })} />
            <input className="mc-input md:col-span-2" placeholder="Location" value={form.locationDescription} onChange={(e) => setForm({ ...form, locationDescription: e.target.value })} />
            <input className="mc-input" placeholder="Moisture level" value={form.moistureLevel} onChange={(e) => setForm({ ...form, moistureLevel: e.target.value })} />
            <select className="mc-input" value={form.pricingMode} onChange={(e) => setForm({ ...form, pricingMode: e.target.value as ProduceForm['pricingMode'] })}>
              <option value="PER_KG">Per kg</option>
              <option value="WHOLE_LOT">Whole lot</option>
            </select>
            <textarea className="mc-input md:col-span-4" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <button className="mc-button mc-button-primary mt-4" onClick={addListing}>
            <Plus size={16} /> Add listing
          </button>
        </section>
      ) : null}

      <section className="grid gap-4 xl:grid-cols-3">
        {filtered.map((listing) => (
          <article key={listing.id} className="mc-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-stone-950">{listing.maizeVariety}</h2>
                <p className="text-sm text-stone-500">{listing.county} - {listing.locationDescription}</p>
              </div>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-900">{listing.status}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <p><span className="font-semibold">Quantity:</span> {listing.quantityKg.toLocaleString()} kg</p>
              <p><span className="font-semibold">Price:</span> KSh {listing.pricePerKg}/kg</p>
              <p><span className="font-semibold">Mode:</span> {listing.pricingMode === 'PER_KG' ? 'Per kg' : 'Whole lot'}</p>
              <p><span className="font-semibold">Moisture:</span> {listing.moistureLevel}</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-600">{listing.description}</p>
            <a className="mc-button mc-button-secondary mt-4 w-full" href={`tel:${listing.farmerPhone}`}>
              <Phone size={16} /> Contact {listing.farmerName}
            </a>
          </article>
        ))}
      </section>
    </div>
  )
}
