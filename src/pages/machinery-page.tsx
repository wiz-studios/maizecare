import { Plus, Send } from 'lucide-react'
import { useState } from 'react'
import {
  counties,
  machineryListings as initialMachines,
  machineryRequests as initialRequests,
} from '../data/mock'
import { useLocalStorageState } from '../hooks/use-local-storage'
import { useAuth } from '../state/auth'
import type { MachineryListing, MachineryRequest } from '../types'

export function MachineryPage() {
  const { profile } = useAuth()
  const [machines, setMachines] = useLocalStorageState<MachineryListing[]>('maize-care-machinery', initialMachines)
  const [requests, setRequests] = useLocalStorageState<MachineryRequest[]>('maize-care-machinery-requests', initialRequests)
  const [newMachine, setNewMachine] = useState({
    name: '',
    category: '',
    description: '',
    county: 'Kericho',
    locationDescription: '',
    pricePerDay: 0,
    ownerContact: '',
  })
  const [requestDates, setRequestDates] = useState<Record<string, { start: string; end: string; location: string }>>({})

  function addMachine() {
    if (!newMachine.name || !newMachine.pricePerDay) return
    setMachines([
      {
        id: crypto.randomUUID(),
        ...newMachine,
        pricePerDay: Number(newMachine.pricePerDay),
        availabilityStatus: 'AVAILABLE',
        createdAt: new Date().toISOString(),
      },
      ...machines,
    ])
    setNewMachine({ name: '', category: '', description: '', county: 'Kericho', locationDescription: '', pricePerDay: 0, ownerContact: '' })
  }

  function requestMachine(machine: MachineryListing) {
    if (!profile) return
    const draft = requestDates[machine.id]
    if (!draft?.start || !draft.end || !draft.location) return
    setRequests([
      {
        id: crypto.randomUUID(),
        machineryId: machine.id,
        machineryName: machine.name,
        farmerId: profile.id,
        farmerName: profile.fullName,
        farmerPhone: profile.phone,
        requestedStartDate: draft.start,
        requestedEndDate: draft.end,
        farmLocation: draft.location,
        notes: '',
        status: 'PENDING',
        createdAt: new Date().toISOString(),
      },
      ...requests,
    ])
  }

  function updateRequest(id: string, status: MachineryRequest['status']) {
    setRequests(requests.map((request) => (request.id === id ? { ...request, status } : request)))
  }

  return (
    <div className="grid gap-5">
      <section className="mc-card p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">Machinery</p>
        <h1 className="mt-2 text-3xl font-bold text-stone-950">Hire farm machinery</h1>
        <p className="mt-2 text-sm leading-6 text-stone-600">Admins publish available equipment. Farmers submit dated requests for approval.</p>
      </section>

      {profile?.role === 'ADMIN' ? (
        <section className="mc-card p-5">
          <h2 className="text-lg font-bold text-stone-950">Add machinery</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <input className="mc-input" placeholder="Name" value={newMachine.name} onChange={(e) => setNewMachine({ ...newMachine, name: e.target.value })} />
            <input className="mc-input" placeholder="Category" value={newMachine.category} onChange={(e) => setNewMachine({ ...newMachine, category: e.target.value })} />
            <select className="mc-input" value={newMachine.county} onChange={(e) => setNewMachine({ ...newMachine, county: e.target.value })}>
              {counties.map((county) => <option key={county}>{county}</option>)}
            </select>
            <input className="mc-input" type="number" placeholder="Price per day" value={newMachine.pricePerDay || ''} onChange={(e) => setNewMachine({ ...newMachine, pricePerDay: Number(e.target.value) })} />
            <input className="mc-input md:col-span-2" placeholder="Location" value={newMachine.locationDescription} onChange={(e) => setNewMachine({ ...newMachine, locationDescription: e.target.value })} />
            <input className="mc-input md:col-span-2" placeholder="Contact" value={newMachine.ownerContact} onChange={(e) => setNewMachine({ ...newMachine, ownerContact: e.target.value })} />
            <textarea className="mc-input md:col-span-4" placeholder="Description" value={newMachine.description} onChange={(e) => setNewMachine({ ...newMachine, description: e.target.value })} />
          </div>
          <button className="mc-button mc-button-primary mt-4" onClick={addMachine}><Plus size={16} /> Add machine</button>
        </section>
      ) : null}

      <section className="grid gap-4 xl:grid-cols-2">
        {machines.map((machine) => (
          <article key={machine.id} className="mc-card p-5">
            <div className="flex justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-stone-950">{machine.name}</h2>
                <p className="text-sm text-stone-500">{machine.category} - {machine.county}</p>
              </div>
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-900">{machine.availabilityStatus}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-600">{machine.description}</p>
            <p className="mt-3 font-semibold">KSh {machine.pricePerDay.toLocaleString()} / day</p>

            {profile?.role === 'FARMER' ? (
              <div className="mt-4 grid gap-2 md:grid-cols-4">
                <input className="mc-input" type="date" onChange={(e) => setRequestDates({ ...requestDates, [machine.id]: { ...requestDates[machine.id], start: e.target.value } })} />
                <input className="mc-input" type="date" onChange={(e) => setRequestDates({ ...requestDates, [machine.id]: { ...requestDates[machine.id], end: e.target.value } })} />
                <input className="mc-input md:col-span-2" placeholder="Farm location" onChange={(e) => setRequestDates({ ...requestDates, [machine.id]: { ...requestDates[machine.id], location: e.target.value } })} />
                <button className="mc-button mc-button-primary md:col-span-4" onClick={() => requestMachine(machine)}><Send size={16} /> Request hire</button>
              </div>
            ) : null}
          </article>
        ))}
      </section>

      <section className="mc-card p-5">
        <h2 className="text-lg font-bold text-stone-950">{profile?.role === 'ADMIN' ? 'All requests' : 'My requests'}</h2>
        <div className="mt-4 grid gap-3">
          {requests
            .filter((request) => profile?.role === 'ADMIN' || request.farmerId === profile?.id)
            .map((request) => (
              <div key={request.id} className="rounded-md border border-stone-200 bg-stone-50 p-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold">{request.machineryName}</p>
                    <p className="text-sm text-stone-600">{request.farmerName} - {request.farmLocation}</p>
                  </div>
                  <span className="text-sm font-semibold text-green-900">{request.status}</span>
                </div>
                {profile?.role === 'ADMIN' ? (
                  <div className="mt-3 flex gap-2">
                    <button className="mc-button mc-button-secondary py-2" onClick={() => updateRequest(request.id, 'APPROVED')}>Approve</button>
                    <button className="mc-button mc-button-secondary py-2" onClick={() => updateRequest(request.id, 'REJECTED')}>Reject</button>
                  </div>
                ) : null}
              </div>
            ))}
        </div>
      </section>
    </div>
  )
}
