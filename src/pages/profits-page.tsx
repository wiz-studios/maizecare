import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { farmTransactions as initialTransactions } from '../data/mock'
import { useLocalStorageState } from '../hooks/use-local-storage'
import { useAuth } from '../state/auth'
import type { FarmTransaction } from '../types'

export function ProfitsPage() {
  const { profile } = useAuth()
  const [transactions, setTransactions] = useLocalStorageState<FarmTransaction[]>('maize-care-transactions', initialTransactions)
  const [form, setForm] = useState({
    type: 'EXPENSE' as FarmTransaction['type'],
    category: '',
    description: '',
    amount: 0,
    transactionDate: new Date().toISOString().slice(0, 10),
    season: '2026 Long rains',
  })

  const mine = transactions.filter((item) => item.farmerId === profile?.id || profile?.id === 'demo-farmer')
  const summary = useMemo(() => {
    const income = mine.filter((item) => item.type === 'INCOME').reduce((sum, item) => sum + item.amount, 0)
    const expenses = mine.filter((item) => item.type === 'EXPENSE').reduce((sum, item) => sum + item.amount, 0)
    const profit = income - expenses
    const margin = income > 0 ? Math.round((profit / income) * 100) : 0
    return { income, expenses, profit, margin }
  }, [mine])

  function addTransaction() {
    if (!profile || !form.category || !form.amount) return
    setTransactions([
      {
        id: crypto.randomUUID(),
        farmerId: profile.id,
        ...form,
        amount: Number(form.amount),
        createdAt: new Date().toISOString(),
      },
      ...transactions,
    ])
    setForm({ ...form, category: '', description: '', amount: 0 })
  }

  return (
    <div className="grid gap-5">
      <section className="mc-card p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">Profit tracker</p>
        <h1 className="mt-2 text-3xl font-bold text-stone-950">Know if the season is profitable</h1>
        <p className="mt-2 text-sm text-stone-600">Record income and expenses, then track net profit and margin.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {[
          ['Income', summary.income],
          ['Expenses', summary.expenses],
          ['Net profit', summary.profit],
          ['Margin', summary.margin, '%'],
        ].map(([label, value, suffix]) => (
          <article key={label} className="mc-card p-5">
            <p className="text-sm font-medium text-stone-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-stone-950">
              {label === 'Margin' ? `${value}${suffix}` : `KSh ${Number(value).toLocaleString()}`}
            </p>
          </article>
        ))}
      </section>

      {profile?.role === 'FARMER' ? (
        <section className="mc-card p-5">
          <h2 className="text-lg font-bold text-stone-950">Add transaction</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <select className="mc-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as FarmTransaction['type'] })}>
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>
            <input className="mc-input" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <input className="mc-input" type="number" placeholder="Amount" value={form.amount || ''} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} />
            <input className="mc-input" type="date" value={form.transactionDate} onChange={(e) => setForm({ ...form, transactionDate: e.target.value })} />
            <input className="mc-input" placeholder="Season" value={form.season} onChange={(e) => setForm({ ...form, season: e.target.value })} />
            <input className="mc-input" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <button className="mc-button mc-button-primary mt-4" onClick={addTransaction}><Plus size={16} /> Add transaction</button>
        </section>
      ) : null}

      <section className="mc-card overflow-hidden">
        <div className="border-b border-stone-200 p-5">
          <h2 className="text-lg font-bold text-stone-950">Transaction history</h2>
        </div>
        <div className="divide-y divide-stone-200">
          {mine.map((item) => (
            <div key={item.id} className="grid gap-2 p-4 md:grid-cols-[1fr_140px_140px] md:items-center">
              <div>
                <p className="font-semibold">{item.category}</p>
                <p className="text-sm text-stone-600">{item.description || item.season}</p>
              </div>
              <span className={`text-sm font-semibold ${item.type === 'INCOME' ? 'text-green-800' : 'text-red-700'}`}>{item.type}</span>
              <p className="font-bold">KSh {item.amount.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
