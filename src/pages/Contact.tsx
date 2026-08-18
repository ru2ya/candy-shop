import { BsGeoAlt, BsClock, BsTelephone } from 'react-icons/bs'
import { MdStorefront } from 'react-icons/md'
import { Reveal } from '../components/Reveal'
import { cn } from '../lib/cn'

export function Contact() {
  return (
    <main>
      <section className="border-b-2 border-roast-100 bg-gradient-to-r from-roast-100 via-amber-100 to-emerald-100">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <Reveal direction="up">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-cocoa sm:text-5xl">
            Dites un bonjour <span className="text-gradient">croustillant</span>
          </h1>
          <p className="mt-3 max-w-xl text-lg text-cocoa-soft">
            Commandes en gros, vente au détail, organiser une fête en tenue snack complète — on
            serait ravis de vous lire.
          </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px]">
        <Reveal direction="up" amount={0.1}>
        <div className="flex flex-col overflow-hidden rounded-3xl border-2 border-roast-100 bg-white shadow-soft">
          <div className="flex items-center justify-between gap-4 px-6 pt-6 sm:px-8">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-cocoa">
              <BsGeoAlt className="text-roast-600" /> Nous trouver
            </h2>
            <span className="text-sm font-semibold text-cocoa-soft">Bouira, Cité 70 Logements</span>
          </div>
          <div className="mt-5 flex-1">
            <iframe
              title="BRNUTS — Bouira, Cité 70 Logements"
              src="https://www.google.com/maps?q=Cit%C3%A9%2070%20Logements%2C%20Bouira%2C%20Alg%C3%A9rie&output=embed"
              className="h-96 w-full border-0 sm:h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
        </Reveal>

        <Reveal direction="up" delay={0.1} amount={0.15}>
        <aside className="h-fit space-y-4 lg:sticky lg:top-32">
          <div className="rounded-3xl border-2 border-roast-100 bg-white p-6 shadow-soft">
            <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-cocoa">
              <MdStorefront className="text-roast-600" /> Visiter la boutique
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cocoa-soft">
              <li className="flex gap-3">
                <BsGeoAlt className="mt-0.5 shrink-0 text-roast-600" />
                <span>Bouira, Cité 70 Logements</span>
              </li>
              <li className="flex gap-3">
                <BsClock className="mt-0.5 shrink-0 text-roast-600" />
                <span>
                  Mar – Dim · 10h – 20h
                  <br />
                  Les lundis, on retorréfie l'inventaire (fermé)
                </span>
              </li>
              <li className="flex gap-3">
                <BsTelephone className="mt-0.5 shrink-0 text-roast-600" />
                <span>0558 87 37 13</span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border-2 border-roast-100 bg-gradient-to-br from-roast-100 to-amber-100 p-6">
            <h3 className="font-display text-lg font-extrabold text-cocoa">Suivez le croquant</h3>
            <p className="mt-2 text-sm text-cocoa-soft">
              Nouvelles du jour, coulisses de la torréfaction, et la dégustation publique
              occasionnelle.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: 'Instagram', href: 'https://www.instagram.com/br_nuts_10/' },
                { label: 'TikTok', href: 'https://www.tiktok.com/@brnuts10' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'rounded-full border-2 border-roast-200 bg-white px-4 py-2 text-sm font-bold text-cocoa transition hover:bg-roast-100',
                  )}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </aside>
        </Reveal>
      </section>
    </main>
  )
}