
import BarImg from "../assets/bar.jpg";
0
export default function Hero() {
  return (
    <section id="accueil" className="section">
      <div className="relative overflow-hidden rounded-2xl border border-base-border">
        {/* Calque décoratif : pas d'événements souris */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-indigo-500/10 via-fuchsia-500/10 to-transparent" />
        
        {/* Contenu au-dessus de tout (z-10) */}
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center p-8">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
              Trouve ta prochaine sortie, <span className="bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">simplement.</span>
            </h1>
            <p className="mt-4 text-base-mute">
              Bars, chichas, night-clubs et makis sélectionnés autour de toi. Horaires, ambiance, et itinéraires en un clin d’œil.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#carte" className="btn-primary">Voir sur la carte</a>
              <a href="#categories" className="btn-ghost">Explorer les catégories</a>
            </div>
          </div>

          <div className="card p-0 overflow-hidden">
            <img
              src={BarImg}
              alt="Ambiance nocturne"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
