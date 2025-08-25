const PHOTOS = [
  'https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1487180144351-b8472da7d491?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1532635223-4e0e2c7856a9?q=80&w=1600&auto=format&fit=crop'
]

export default function Gallery() {
  return (
    <section className="section">
      <div className="section-head">
        <h2 className="section-title">Ambiances</h2>
        <span className="text-sm text-base-mute">{PHOTOS.length} photos</span>
      </div>
      <p className="mt-2 text-base-mute">Quelques inspirations visuelles.</p>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
        {PHOTOS.map((src, i) => (
          <div key={i} className="card overflow-hidden aspect-[4/3] group">
            <img src={src} alt="Ambiance" className="img-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"/>
          </div>
        ))}
      </div>
    </section>
  )
}