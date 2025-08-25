import { Instagram, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-base-border mt-16">
      <div className="section py-8">
        {/* Passe en grille sur mobile, flex sur ≥sm, et autorise le wrap */}
        <div className="grid gap-3 sm:flex sm:items-center sm:justify-between sm:gap-4 flex-wrap">
          {/* Ligne 1 : copyright */}
          <p className="text-sm text-base-mute text-center sm:text-left">
            © {new Date().getFullYear()} VitrineSorties — Tous droits réservés.
          </p>

          {/* Ligne 2 : liens – centrés en mobile, wrap si besoin */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2 sm:gap-4 text-sm">
            <a className="hover:underline" href="#">Mentions légales</a>
            <a className="hover:underline" href="#">Confidentialité</a>

            {/* Boutons compacts en mobile */}
            <a
              className="btn-ghost btn-sm"
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
              <span className="hidden xs:inline">Instagram</span>
            </a>

            <a className="btn-ghost btn-sm" href="#contact" aria-label="Contact">
              <Phone className="w-4 h-4" />
              <span className="hidden xs:inline">Contact</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
