import { MessageCircle, Phone, Plus, Search, Send } from 'lucide-react'
import { useMemo, useState } from 'react'
import { counties, marketMessages as initialMessages, marketRequests as initialRequests, produceListings as initialListings } from '../data/mock'
import { useLocalStorageState } from '../hooks/use-local-storage'
import { useAuth } from '../state/auth'
import type { MarketMessage, MarketRequest, ProduceListing } from '../types'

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
  const [requests, setRequests] = useLocalStorageState<MarketRequest[]>('maize-care-market-requests', initialRequests)
  const [messages, setMessages] = useLocalStorageState<MarketMessage[]>('maize-care-market-messages', initialMessages)
  const [query, setQuery] = useState('')
  const [county, setCounty] = useState('ALL')
  const [form, setForm] = useState<ProduceForm>(emptyForm)
  const [requestDrafts, setRequestDrafts] = useState<Record<string, { quantityKg: number; offeredPricePerKg: number; message: string }>>({})
  const [messageDrafts, setMessageDrafts] = useState<Record<string, string>>({})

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

  function createRequest(listing: ProduceListing) {
    if (!profile) return
    const draft = requestDrafts[listing.id]
    if (!draft?.quantityKg || !draft.offeredPricePerKg) return
    setRequests([
      {
        id: crypto.randomUUID(),
        listingId: listing.id,
        listingTitle: listing.maizeVariety,
        buyerId: profile.id,
        buyerName: profile.fullName,
        farmerId: listing.farmerId,
        farmerName: listing.farmerName,
        quantityKg: Number(draft.quantityKg),
        offeredPricePerKg: Number(draft.offeredPricePerKg),
        message: draft.message,
        status: 'PENDING',
        createdAt: new Date().toISOString(),
      },
      ...requests,
    ])
    setRequestDrafts({ ...requestDrafts, [listing.id]: { quantityKg: 0, offeredPricePerKg: 0, message: '' } })
  }

  function updateRequest(id: string, status: MarketRequest['status']) {
    setRequests(requests.map((request) => (request.id === id ? { ...request, status } : request)))
  }

  function sendMarketMessage(request: MarketRequest) {
    if (!profile || !messageDrafts[request.id]?.trim()) return
    setMessages([
      ...messages,
      {
        id: crypto.randomUUID(),
        requestId: request.id,
        senderId: profile.id,
        senderName: profile.fullName,
        message: messageDrafts[request.id].trim(),
        createdAt: new Date().toISOString(),
      },
    ])
    setMessageDrafts({ ...messageDrafts, [request.id]: '' })
  }

  const visibleRequests = requests.filter(
    (request) => request.buyerId === profile?.id || request.farmerId === profile?.id || profile?.role === 'ADMIN',
  )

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
            <div className="mt-4 grid gap-2">
              <a className="mc-button mc-button-secondary w-full" href={`tel:${listing.farmerPhone}`}>
                <Phone size={16} /> Call {listing.farmerName}
              </a>
              {profile?.role === 'CUSTOMER' ? (
                <div className="rounded-lg border border-stone-200 bg-stone-50 p-3">
                  <div className="grid gap-2 md:grid-cols-2">
                    <input className="mc-input" type="number" placeholder="Quantity kg" value={requestDrafts[listing.id]?.quantityKg || ''} onChange={(e) => setRequestDrafts({ ...requestDrafts, [listing.id]: { ...requestDrafts[listing.id], quantityKg: Number(e.target.value) } })} />
                    <input className="mc-input" type="number" placeholder="Offer per kg" value={requestDrafts[listing.id]?.offeredPricePerKg || ''} onChange={(e) => setRequestDrafts({ ...requestDrafts, [listing.id]: { ...requestDrafts[listing.id], offeredPricePerKg: Number(e.target.value) } })} />
                  </div>
                  <textarea className="mc-input mt-2" placeholder="Message to farmer" value={requestDrafts[listing.id]?.message || ''} onChange={(e) => setRequestDrafts({ ...requestDrafts, [listing.id]: { ...requestDrafts[listing.id], message: e.target.value } })} />
                  <button className="mc-button mc-button-primary mt-2 w-full" onClick={() => createRequest(listing)}><Send size={16} /> Send request</button>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </section>

      <section className="mc-card p-5">
        <div className="flex items-center gap-2">
          <MessageCircle className="text-green-800" size={20} />
          <h2 className="text-lg font-bold text-stone-950">Market requests and chat</h2>
        </div>
        <div className="mt-4 grid gap-4">
          {visibleRequests.length > 0 ? visibleRequests.map((request) => (
            <div key={request.id} className="rounded-lg border border-stone-200 bg-stone-50 p-4">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-bold text-stone-950">{request.listingTitle}</p>
                  <p className="text-sm text-stone-600">{request.quantityKg.toLocaleString()} kg at KSh {request.offeredPricePerKg}/kg</p>
                  <p className="text-sm text-stone-500">Buyer: {request.buyerName} - Farmer: {request.farmerName}</p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-green-900">{request.status}</span>
              </div>
              {request.message ? <p className="mt-3 rounded-md bg-white p-3 text-sm text-stone-700">{request.message}</p> : null}
              {profile?.id === request.farmerId ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="mc-button mc-button-secondary py-2" onClick={() => updateRequest(request.id, 'ACCEPTED')}>Accept</button>
                  <button className="mc-button mc-button-secondary py-2" onClick={() => updateRequest(request.id, 'REJECTED')}>Reject</button>
                  <button className="mc-button mc-button-secondary py-2" onClick={() => updateRequest(request.id, 'COMPLETED')}>Complete</button>
                </div>
              ) : null}
              <div className="mt-4 grid gap-2">
                {messages.filter((message) => message.requestId === request.id).map((message) => (
                  <div key={message.id} className="rounded-md bg-white p-3 text-sm">
                    <p className="font-semibold text-stone-900">{message.senderName}</p>
                    <p className="mt-1 text-stone-600">{message.message}</p>
                  </div>
                ))}
                <div className="flex gap-2">
                  <input className="mc-input" placeholder="Write a message" value={messageDrafts[request.id] || ''} onChange={(e) => setMessageDrafts({ ...messageDrafts, [request.id]: e.target.value })} />
                  <button className="mc-button mc-button-primary" onClick={() => sendMarketMessage(request)}><Send size={16} /> Send</button>
                </div>
              </div>
            </div>
          )) : <p className="text-sm text-stone-600">No market requests yet.</p>}
        </div>
      </section>
    </div>
  )
}
