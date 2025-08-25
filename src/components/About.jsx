import Bar1Img from "../assets/bar1.jpg";

export default function About() {
  return (
    <section className="section" aria-labelledby="about-title">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="order-2 md:order-1">
          <h2 id="about-title" className="text-2xl font-semibold">À propos</h2>
          <p className="mt-3 text-base-mute">Notre mission : t’aider à sortir sans prise de tête. Chaque lieu présente des infos claires (adresse, photo, contact) et une <strong>carte interactive</strong> pour t’y rendre facilement.</p>
        </div>
        <div className="order-1 md:order-2 card overflow-hidden">
          <img src={Bar1Img} alt="Groupe d'amis sortant" className="w-full h-64 object-cover"/>
        </div>
      </div>
    </section>
  )
}