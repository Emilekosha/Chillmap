import { useState } from 'react'
import BarImg from "../assets/wat.png";

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const waText = encodeURIComponent(
    `Bonjour, je suis ${form.name || 'un visiteur'} (${form.email || 'sans email'}) : ${form.message || ''}`
  )

  return (
    <section id="contact" className="section">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-2 text-base-mute">Une question, un partenariat, un ajout de lieu ?</p>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <form className="card p-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm text-base-mute">Nom</label>
            <input name="name" value={form.name} onChange={onChange} placeholder="Votre nom" className="mt-1 w-full rounded-xl bg-transparent border border-base-border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white/10"/>
          </div>
          <div>
            <label className="block text-sm text-base-mute">Email</label>
            <input type="email" name="email" value={form.email} onChange={onChange} placeholder="vous@exemple.com" className="mt-1 w-full rounded-xl bg-transparent border border-base-border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white/10"/>
          </div>
          <div>
            <label className="block text-sm text-base-mute">Message</label>
            <textarea name="message" value={form.message} onChange={onChange} rows={5} placeholder="Votre message..." className="mt-1 w-full rounded-xl bg-transparent border border-base-border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white/10"/>
          </div>
          <div className="flex gap-3">
            <button className="btn" type="submit" onClick={() => alert('Merci ! (démonstration, pas d’envoi)')}>Envoyer</button>
            <a className="btn" href={`https://wa.me/2250700009999?text=${waText}`} target="_blank" rel="noreferrer">WhatsApp direct</a>
          </div>
        </form>
        <div className="card p-5">
          <h3 className="font-semibold">Infos</h3>
          <p className="mt-2 text-base-mute text-sm">Nous répondons généralement sous 24h. Vous pouvez aussi nous écrire sur WhatsApp pour une réponse plus rapide.</p>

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