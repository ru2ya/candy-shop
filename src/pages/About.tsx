import { Link } from 'react-router-dom'
import { BsStars, BsChatDots, BsCashCoin } from 'react-icons/bs'
import { GiPeanut, GiChiliPepper, GiChipsBag, GiSodaCan } from 'react-icons/gi'
import { Reveal } from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'

const VALUES = [
  {
    icon: BsStars,
    title: 'Torréfié frais chaque jour',
    text: 'Nous torréfions nos noix chaque matin en petits lots. Si un sac traîne trop longtemps, il part au compost — jamais au client.',
  },
  {
    icon: BsChatDots,
    title: 'Le rayon complet',
    text: 'Noix, Takis, chips et boissons fraîches — tout l’allée snacks dans une petite boutique. Si ça croque, on le stocke probablement.',
  },
  {
    icon: BsCashCoin,
    title: 'Prix honnêtes',
    text: 'Pas de casse-tête de paiement en ligne, pas de frais surprises. Commandez, récupérez, payez à l’arrivée. Simple comme une poignée de cacahuètes.',
  },
]

const TIMELINE = [
  { icon: GiPeanut, g: 'from-roast-300 via-roast-100 to-amber-200', t: '2019' },
  { icon: GiChipsBag, g: 'from-amber-200 via-cream to-roast-200', t: '2021' },
  { icon: GiSodaCan, g: 'from-roast-300 via-roast-200 to-amber-200', t: '2023' },
  { icon: GiChiliPepper, g: 'from-amber-300 via-amber-200 to-roast-200', t: "Aujourd'hui" },
]

export function About() {
  return (
    <main>
      <section className="relative overflow-hidden border-b-2 border-roast-100 bg-gradient-to-r from-roast-100 via-cream to-amber-100">
        <div className="pointer-events-none absolute -left-8 bottom-0 h-44 w-44 rounded-full bg-amber-300/50 blur-2xl" />
        <div className="pointer-events-none absolute right-1/4 top-6 h-36 w-36 rounded-full bg-roast-300/50 blur-2xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <Reveal direction="up">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-roast-200 bg-white px-4 py-1.5 text-sm font-bold text-roast-700">
              <GiPeanut /> Notre histoire
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight text-cocoa sm:text-5xl">
              On a commencé avec un sac de
              <span className="text-gradient"> cacahuètes à peine torréfiées</span>
              et une grande idée.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-cocoa-soft">
              En 2019, le premier lot de cacahuètes de Bruno est sorti un peu trop pâle. Alors il l’a
              retorréfié, y a ajouté des Takis et des sodas glacés, et le quartier n’a plus jamais
              été le même. Ce sac modeste est devenu BRNUTS — votre coin pour les noix fraîches,
              les chips roulées épicées, les chips croquantes et les boissons bien fraîches.
            </p>
          </div>
          </Reveal>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="grid grid-cols-2 gap-3">
              {TIMELINE.map((item, i) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.t}
                    className={`flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-white/70 bg-gradient-to-br p-8 text-center shadow-candy backdrop-blur ${
                      i % 2 === 1 ? 'translate-y-6 animate-float-slow' : 'animate-float'
                    }`}
                  >
                    <span
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-4xl text-roast-700 shadow-soft ${item.g}`}
                    >
                      <Icon />
                    </span>
                    <span className="font-display text-xl font-extrabold text-cocoa">{item.t}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal direction="up">
          <h2 className="text-center font-display text-3xl font-extrabold text-cocoa sm:text-4xl">
            Ce sur quoi on repose
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-cocoa-soft">
            Trois petites promesses qui rendent le croquant encore meilleur.
          </p>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3" stagger={0.1} amount={0.2}>
          {VALUES.map((v) => {
            const Icon = v.icon
            return (
              <StaggerItem key={v.title}>
              <div
                className="rounded-3xl border-2 border-roast-100 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-candy"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-roast-100 to-amber-100 text-3xl text-roast-700">
                  <Icon />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-cocoa">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cocoa-soft">{v.text}</p>
              </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <Reveal direction="up">
        <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-roast-800 via-roast-700 to-amber-800 p-10 text-center shadow-candy sm:p-16">
          <span className="mx-auto flex h-20 w-20 animate-float items-center justify-center rounded-3xl bg-white/15 text-6xl text-amber-300">
            <GiPeanut />
          </span>
          <h2 className="mx-auto mt-4 max-w-xl font-display text-3xl font-extrabold text-white sm:text-4xl">
            Venez croquer les noix les plus fraîches de la ville.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-white/90">
            Passez à la boutique ou commandez en ligne pour un retrait — votre coin snack vous
            attend.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="rounded-full bg-white px-8 py-4 font-display text-lg font-bold text-roast-700 shadow-candy transition hover:-translate-y-0.5 active:scale-95"
            >
              Parcourir le rayon
            </Link>
            <Link
              to="/contact"
              className="rounded-full border-2 border-white/60 px-8 py-4 font-display text-lg font-bold text-white transition hover:bg-white/10"
            >
              Dites bonjour
            </Link>
          </div>
        </div>
        </Reveal>
      </section>
    </main>
  )
}