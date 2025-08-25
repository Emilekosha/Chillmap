import { useEffect, useMemo, useState } from 'react'
import { Beer, Wind, Music, Utensils, Circle, ChevronRight } from 'lucide-react'
import { BARS, CHICHAS, CLUBS, MAKIS } from '../data/places'

const CATS = [
  { key: 'bar', title: 'Bars', icon: Beer, emoji: '🍻', desc: 'Bières pression, cocktails, terrasses conviviales.' },
  { key: 'chicha', title: 'Chichas', icon: Wind, emoji: '💨', desc: 'Saveurs variées, déco cosy et chill.' },
  { key: 'club', title: 'Night‑Clubs', icon: Music, emoji: '🎶', desc: 'DJ sets, piste de danse, soirées à thème.' },
  { key: 'maki', title: 'Maki', icon: Utensils, emoji: '🍲', desc: 'Grillades, poissons braisés, ambiance locale.' }
]

const DATASETS = { bar: BARS, chicha: CHICHAS, club: CLUBS, maki: MAKIS }

export default function Categories() {
  const [selected, setSelected] = useState('bar')

  useEffect(() => {
    const hash = (window.location.hash || '').replace('#', '').toLowerCase()
    if (!hash) return
    if (['bar','bars'].includes(hash)) setSelected('bar')
    if (['chicha','chichas'].includes(hash)) setSelected('chicha')
    if (['club','clubs'].includes(hash)) setSelected('club')
    if (['maki','makis'].includes(hash)) setSelected('maki')
  }, [])

  const items = useMemo(() => DATASETS[selected] || [], [selected])

  return (
    <section id="categories" className="section">
      <div className="section-head">
        <h2 className="section-title">Catégories</h2>
        <span className="text-sm text-base-mute">{items.length} lieux</span>
      </div>
      <p className="mt-2 text-base-mute">Choisis ton ambiance du soir et découvre les lieux correspondants.</p>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATS.map(({ key, title, icon: Icon, emoji, desc }) => {
          const active = selected === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setSelected(key)
                const el = document.getElementById('liste-categorie')
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                history.replaceState(null, '', `#${key}`)
              }}
              className={`text-left card card-hover p-5 transition ${active ? 'ring-1 ring-indigo-500/30' : 'hover:border-white/20'}`}
              aria-pressed={active}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden>{emoji}</span>
                {Icon ? <Icon aria-hidden className="w-5 h-5"/> : <Circle aria-hidden className="w-5 h-5"/>}
              </div>
              <h3 className="mt-3 font-semibold flex items-center gap-2">{title} {active && <ChevronRight className="w-4 h-4"/>}</h3>
              <p className="mt-1 text-base-mute text-sm">{desc}</p>
            </button>
          )
        })}
      </div>

      <div id="liste-categorie" className="mt-10">
        <h3 className="text-xl font-semibold capitalize">{CATS.find(c => c.key === selected)?.title}</h3>
        {items.length === 0 ? (
          <p className="mt-3 text-base-mute">Aucun lieu pour cette catégorie.</p>
        ) : (
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((p) => (
              <article key={p.id} className="card card-hover overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-40 object-cover"/>
                <div className="p-4">
                  <h4 className="font-semibold">{p.name}</h4>
                  <p className="text-sm text-base-mute mt-1">{p.address}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a className="btn-ghost text-sm" href={`tel:${p.contact}`}>Appeler</a>
                    <a className="btn-ghost text-sm" href={`https://wa.me/${p.contact.replace(/[^0-9]/g,'')}?text=${encodeURIComponent('Bonjour, je souhaite des infos sur ' + p.name)}`} target="_blank" rel="noreferrer">WhatsApp</a>
                    <a className="btn-primary text-sm" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.address)}`} target="_blank" rel="noreferrer">Itinéraire</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
