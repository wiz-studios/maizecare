import { ImageUp, Plus, Search, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { diseaseGuides } from '../data/mock'
import { useLocalStorageState } from '../hooks/use-local-storage'
import { useAuth } from '../state/auth'
import type { DiseaseGuide } from '../types'

const emptyGuide: Omit<DiseaseGuide, 'id'> = {
  title: '',
  type: 'DISEASE',
  affectedStage: '',
  symptoms: '',
  prevention: '',
  controlMeasures: '',
  severity: 'Medium',
}

export function DiseaseLibraryPage() {
  const [guides, setGuides] = useLocalStorageState<DiseaseGuide[]>('maize-care-disease-guides', diseaseGuides)
  const [query, setQuery] = useState('')
  const [type, setType] = useState<'ALL' | 'PEST' | 'DISEASE'>('ALL')
  const [form, setForm] = useState(emptyGuide)
  const [diagnosis, setDiagnosis] = useState({
    imagePreviewUrl: '',
    symptoms: [] as string[],
    growthStage: 'Vegetative',
    notes: '',
  })
  const { profile } = useAuth()

  useEffect(() => {
    const existingIds = new Set(guides.map((guide) => guide.id))
    const missingDefaults = diseaseGuides.filter((guide) => !existingIds.has(guide.id))
    if (missingDefaults.length > 0) {
      setGuides([...guides, ...missingDefaults])
    }
  }, [guides, setGuides])

  const pestCount = guides.filter((guide) => guide.type === 'PEST').length
  const diseaseCount = guides.filter((guide) => guide.type === 'DISEASE').length

  const filtered = useMemo(
    () =>
      guides.filter((guide) => {
        const matchesQuery =
          guide.title.toLowerCase().includes(query.toLowerCase()) ||
          guide.symptoms.toLowerCase().includes(query.toLowerCase())
        const matchesType = type === 'ALL' || guide.type === type
        return matchesQuery && matchesType
      }),
    [guides, query, type],
  )

  function addGuide() {
    if (!form.title || !form.symptoms || profile?.role !== 'ADMIN') return
    setGuides([{ id: crypto.randomUUID(), ...form }, ...guides])
    setForm(emptyGuide)
  }

  const symptomOptions = ['Leaf holes', 'Yellow streaking', 'Grey lesions', 'Wilting', 'Moldy kernels', 'Weak stalks', 'Dead hearts', 'Storage holes']
  const diagnosisMatches = useMemo(() => {
    const selectedText = `${diagnosis.symptoms.join(' ')} ${diagnosis.growthStage} ${diagnosis.notes}`.toLowerCase()
    if (!selectedText.trim()) return []
    return guides
      .map((guide) => {
        const haystack = `${guide.title} ${guide.affectedStage} ${guide.symptoms}`.toLowerCase()
        const score = diagnosis.symptoms.reduce((sum, symptom) => sum + (haystack.includes(symptom.toLowerCase().split(' ')[0]) ? 2 : 0), 0) + (haystack.includes(diagnosis.growthStage.toLowerCase()) ? 1 : 0)
        return { guide, score }
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.guide)
  }, [diagnosis, guides])

  function toggleSymptom(symptom: string) {
    setDiagnosis((current) => ({
      ...current,
      symptoms: current.symptoms.includes(symptom)
        ? current.symptoms.filter((item) => item !== symptom)
        : [...current.symptoms, symptom],
    }))
  }

  function handleImage(file?: File) {
    if (!file) return
    setDiagnosis({ ...diagnosis, imagePreviewUrl: URL.createObjectURL(file) })
  }

  return (
    <div className="grid gap-5">
      <section className="mc-card p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">Field diagnosis library</p>
            <h1 className="mt-2 text-3xl font-bold text-stone-950">Pests and diseases library</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
              Browse common maize threats by symptoms, growth stage, prevention, and control guidance.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-green-100 px-3 py-1 text-green-900">{guides.length} total guides</span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">{pestCount} pests</span>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-900">{diseaseCount} diseases</span>
            </div>
          </div>
          {profile?.role === 'ADMIN' ? <button className="mc-button mc-button-primary" onClick={addGuide}><Plus size={16} /> Save guide</button> : null}
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_220px]">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
            <input
              className="mc-input pl-10"
              placeholder="Search symptoms or disease name"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <select className="mc-input" value={type} onChange={(event) => setType(event.target.value as typeof type)}>
            <option value="ALL">All types</option>
            <option value="PEST">Pests</option>
            <option value="DISEASE">Diseases</option>
          </select>
        </div>
      </section>

      {profile?.role === 'ADMIN' ? (
        <section className="mc-card p-5">
          <h2 className="text-lg font-bold text-stone-950">Admin guide entry</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <input className="mc-input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <select className="mc-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as DiseaseGuide['type'] })}>
              <option value="DISEASE">Disease</option>
              <option value="PEST">Pest</option>
            </select>
            <select className="mc-input" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as DiseaseGuide['severity'] })}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <input className="mc-input md:col-span-3" placeholder="Affected stage" value={form.affectedStage} onChange={(e) => setForm({ ...form, affectedStage: e.target.value })} />
            <textarea className="mc-input md:col-span-3" placeholder="Symptoms" value={form.symptoms} onChange={(e) => setForm({ ...form, symptoms: e.target.value })} />
            <textarea className="mc-input md:col-span-3" placeholder="Prevention" value={form.prevention} onChange={(e) => setForm({ ...form, prevention: e.target.value })} />
            <textarea className="mc-input md:col-span-3" placeholder="Control measures" value={form.controlMeasures} onChange={(e) => setForm({ ...form, controlMeasures: e.target.value })} />
          </div>
        </section>
      ) : null}

      {profile?.role === 'FARMER' ? (
        <section className="mc-card p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-800">Photo diagnosis assistant</p>
              <h2 className="mt-2 text-2xl font-bold text-stone-950">Upload symptoms and get likely matches</h2>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                This is a rule-based first version. It uses the selected symptoms and growth stage to suggest likely pests or diseases.
              </p>
            </div>
            <label className="mc-button mc-button-secondary cursor-pointer">
              <ImageUp size={16} /> Upload photo
              <input className="hidden" type="file" accept="image/*" onChange={(event) => handleImage(event.target.files?.[0])} />
            </label>
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-[260px_1fr_0.9fr]">
            <div className="grid min-h-48 place-items-center rounded-lg border border-dashed border-stone-300 bg-stone-50">
              {diagnosis.imagePreviewUrl ? (
                <img className="h-full max-h-64 w-full rounded-lg object-cover" src={diagnosis.imagePreviewUrl} alt="Uploaded maize symptom" />
              ) : (
                <div className="px-5 text-center text-sm text-stone-500">Upload a leaf, stalk, cob, or grain photo</div>
              )}
            </div>
            <div>
              <label className="grid gap-1.5">
                <span className="mc-label">Growth stage</span>
                <select className="mc-input" value={diagnosis.growthStage} onChange={(event) => setDiagnosis({ ...diagnosis, growthStage: event.target.value })}>
                  {['Seedling', 'Vegetative', 'Tasseling', 'Silking', 'Grain filling', 'Maturity', 'Storage'].map((stage) => (
                    <option key={stage}>{stage}</option>
                  ))}
                </select>
              </label>
              <div className="mt-4">
                <span className="mc-label">Visible symptoms</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {symptomOptions.map((symptom) => (
                    <button
                      key={symptom}
                      type="button"
                      className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${diagnosis.symptoms.includes(symptom) ? 'border-green-700 bg-green-50 text-green-900' : 'border-stone-200 bg-white text-stone-600'}`}
                      onClick={() => toggleSymptom(symptom)}
                    >
                      {symptom}
                    </button>
                  ))}
                </div>
              </div>
              <textarea className="mc-input mt-4" placeholder="Additional notes" value={diagnosis.notes} onChange={(event) => setDiagnosis({ ...diagnosis, notes: event.target.value })} />
            </div>
            <div className="rounded-lg border border-stone-200 bg-stone-50 p-4">
              <div className="flex items-center gap-2">
                <Sparkles className="text-green-800" size={18} />
                <h3 className="font-bold text-stone-950">Likely matches</h3>
              </div>
              <div className="mt-4 grid gap-3">
                {diagnosisMatches.length > 0 ? diagnosisMatches.map((guide) => (
                  <div key={guide.id} className="rounded-md bg-white p-3 shadow-sm">
                    <p className="font-semibold text-stone-950">{guide.title}</p>
                    <p className="mt-1 text-xs text-stone-500">{guide.type} - {guide.severity} severity</p>
                    <p className="mt-2 text-sm text-stone-600">{guide.controlMeasures}</p>
                  </div>
                )) : <p className="text-sm text-stone-600">Select symptoms to see suggested guides.</p>}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="grid gap-4 xl:grid-cols-3">
        {filtered.map((guide) => (
          <article key={guide.id} className="mc-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-5 py-3">
              <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-900">{guide.type}</span>
              <span className="text-xs font-semibold text-stone-500">{guide.severity} severity</span>
            </div>
            <div className="p-5">
              <h2 className="text-lg font-bold text-stone-950">{guide.title}</h2>
              <p className="mt-1 text-sm text-stone-500">{guide.affectedStage}</p>

              <div className="mt-4 grid gap-3 text-sm leading-6">
                <div>
                  <p className="font-semibold text-stone-800">Symptoms</p>
                  <p className="text-stone-600">{guide.symptoms}</p>
                </div>
                <div>
                  <p className="font-semibold text-stone-800">Prevention</p>
                  <p className="text-stone-600">{guide.prevention}</p>
                </div>
                <div>
                  <p className="font-semibold text-stone-800">Control</p>
                  <p className="text-stone-600">{guide.controlMeasures}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
