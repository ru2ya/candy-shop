import { useState, type FormEvent } from 'react'
import { BsGeoAlt, BsClock, BsTelephone, BsChatDots, BsCheckCircleFill } from 'react-icons/bs'
import { MdStorefront } from 'react-icons/md'
import { Reveal } from '../components/Reveal'
import { cn } from '../lib/cn'

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

const EMPTY: ContactForm = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const [form, setForm] = useState<ContactForm>(EMPTY)
  const [sent, setSent] = useState(false)

  const set = <K extends keyof ContactForm>(key: K, value: ContactForm[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm(EMPTY)
    window.setTimeout(() => setSent(false), 4000)
  }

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
        <div className="rounded-3xl border-2 border-roast-100 bg-white p-6 shadow-soft sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-cocoa">
            <BsChatDots className="text-roast-600" /> Envoyez-nous un message
          </h2>
          {sent && (
            <div className="mt-4 flex animate-pop items-center gap-2 rounded-2xl bg-emerald-100 p-4 text-sm font-bold text-emerald-600">
              <BsCheckCircleFill /> Message envoyé ! On vous répondra sous 24 heures.
            </div>
          )}
          <form onSubmit={submit} className="mt-6 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1.5 block text-sm font-bold text-cocoa">
                  Votre nom
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Bruno R."
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1.5 block text-sm font-bold text-cocoa">
                  Votre e-mail
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="vous@email.com"
                  className="field"
                />
              </div>
            </div>
            <div>
              <label htmlFor="c-subject" className="mb-1.5 block text-sm font-bold text-cocoa">
                Sujet
              </label>
              <input
                id="c-subject"
                type="text"
                value={form.subject}
                onChange={(e) => set('subject', e.target.value)}
                placeholder="Vente en gros, paniers de fête, croustillant en général…"
                className="field"
              />
            </div>
            <div>
              <label htmlFor="c-message" className="mb-1.5 block text-sm font-bold text-cocoa">
                Message
              </label>
              <textarea
                id="c-message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                placeholder="Dites-nous tout…"
                className="field resize-none"
              />
            </div>
            <button
              type="submit"
              className="justify-self-start rounded-full bg-gradient-to-r from-roast-700 to-roast-600 px-8 py-4 font-display text-lg font-bold text-white shadow-candy transition hover:-translate-y-0.5 active:scale-95"
            >
              Envoyer le message
            </button>
          </form>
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