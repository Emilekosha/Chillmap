// src/components/Stars.jsx
// Affiche 5 étoiles (★). Si on passe onRate, elles deviennent cliquables.
export default function Stars({ value = 0, onRate }) {
  const active = Math.round(value); // simple et lisible (arrondi à l'entier)
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={onRate ? (e) => { e.stopPropagation(); onRate(n); } : undefined}
          title={onRate ? `Noter ${n}/5` : undefined}
          className={onRate ? "cursor-pointer" : "cursor-default"}
          aria-label={`${n} étoiles`}
        >
          <span className={`text-yellow-400 text-lg leading-none ${n <= active ? "opacity-100" : "opacity-30"}`}>
            ★
          </span>
        </button>
      ))}
      <span className="text-xs text-base-mute ml-2">{value.toFixed(1)}</span>
    </div>
  );
}
