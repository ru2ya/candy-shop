import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { gsap } from '../lib/scroll'
import { EASE, staggerContainer, lineReveal } from '../lib/animations'
import { BsCartFill, BsChevronDown, BsClock } from 'react-icons/bs'
import { GiPeanut, GiChiliPepper, GiChipsBag, GiSodaCan, GiGiftTrap } from 'react-icons/gi'
import { useCatalog } from '../context/CatalogContext'
import { ProductCard } from '../components/ProductCard'
import { Reveal } from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'

const HERO_LINES = [
  { text: 'Noix fraîchement torréfiées,', accent: false },
  { text: 'Takis & chips qui', accent: false },
  { text: 'croquent à souhait.', accent: true },
]

const HERO_CHIPS = [
  { icon: GiPeanut, label: 'Torréfié chaque jour', className: 'left-0 top-24' },
  { icon: GiChiliPepper, label: 'Feu direct', className: '-right-3 top-2 hidden sm:flex' },
  { icon: GiChipsBag, label: 'Ultra-croquant', className: '-left-4 -bottom-6' },
  { icon: GiSodaCan, label: 'Glacé', className: 'bottom-6 -right-2 hidden sm:flex' },
]

export function Home() {
  const { categories, getFeatured } = useCatalog()
  const featured = getFeatured()
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // drifting gradient blobs
      gsap.to('.hero-blob', {
        y: '+=60',
        x: '+=40',
        duration: 9,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 1.2,
      })

      // floating snack chips around the logo
      gsap.utils.toArray<HTMLElement>('.hero-chip').forEach((el, i) => {
        gsap.to(el, {
          y: '+=26',
          x: i % 2 ? 14 : -14,
          rotate: i % 2 ? 6 : -6,
          duration: 5 + i * 0.7,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.35,
        })
      })

      // subtle bob on the logo card
      gsap.to('.hero-logo', {
        y: '+=10',
        duration: 4.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // parallax + fade as the hero scrolls away
      gsap.to('.hero-content', {
        yPercent: 14,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <main>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-roast-900 text-white"
      >
        {/* background */}
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="hero-blob pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-roast-600/50 blur-3xl" />
        <div className="hero-blob pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-amber-600/30 blur-3xl" />
        <div className="hero-blob pointer-events-none absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-roast-500/40 blur-3xl" />

        <div className="hero-content relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 pt-14 sm:px-6 lg:grid-cols-2 lg:pb-28 lg:pt-20">
          {/* Left: headline */}
          <div>
            <motion.h1
              className="mt-2 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
              variants={staggerContainer(0.14, 0.1)}
              initial="hidden"
              animate="show"
            >
              {HERO_LINES.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${line.accent ? 'text-gradient' : ''}`}
                    variants={lineReveal}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
              className="mt-6 max-w-lg text-base text-white/70 sm:text-lg"
            >
              Torréfaction maison. Noix, Takis, chips & boissons fraîches.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 px-8 py-4 font-display text-lg font-bold text-roast-900 shadow-candy transition duration-300 hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
              >
                <BsCartFill /> Commander sur place
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[GiPeanut, GiChiliPepper, GiChipsBag, GiSodaCan].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-roast-900 bg-roast-100 text-xl text-roast-700 shadow-soft"
                  >
                    <Icon />
                  </span>
                ))}
              </div>
              <div className="text-sm font-semibold text-white/60">
                <p className="font-display text-lg font-extrabold text-white">0 conservateurs</p>
                <p>dans tout ce qu'on torréfie.</p>
              </div>
            </motion.div>
          </div>

          {/* Right: hero composition */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="hero-logo relative">
              <img
                src="/hero.png"
                alt="BRNUTS hero — freshly roasted nuts"
                className="aspect-square w-full object-cover"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 font-display text-sm font-extrabold text-roast-800 shadow-soft">
                Petit lot · torréfié aujourd'hui
              </div>
            </div>

            {HERO_CHIPS.map((chip, i) => {
              const Icon = chip.icon
              return (
                <div
                  key={i}
                  className={`hero-chip absolute ${chip.className} flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-3 py-2 shadow-candy backdrop-blur`}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-lg text-roast-900">
                    <Icon />
                  </span>
                  <span className="pr-1 font-display text-xs font-extrabold text-white">
                    {chip.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/50 lg:flex">
          <span className="font-display text-[11px] font-bold uppercase tracking-[0.3em]">
            Défiler
          </span>
          <BsChevronDown className="animate-scroll-bounce text-xl" />
        </div>
      </section>

      {/* Category shortcuts */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal className="flex items-end justify-between">
          <h2 className="font-display text-3xl font-extrabold text-cocoa sm:text-4xl">
            Commander selon vos envies
          </h2>
          <Link
            to="/shop"
            className="hidden font-display font-bold text-roast-600 hover:text-roast-700 sm:block"
          >
            Tout voir →
          </Link>
        </Reveal>
        <Stagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-4" stagger={0.07}>
          {categories.map((c) => {
            const Icon = c.icon
            return (
              <StaggerItem key={c.id}>
                <Link
                  to={`/shop?category=${c.id}`}
                  className="group flex h-full flex-col items-center rounded-3xl border-2 border-roast-100 bg-white p-5 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:border-roast-300 hover:shadow-candy"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-roast-100 to-amber-100 text-3xl text-roast-700 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon />
                  </span>
                  <span className="mt-3 block font-display font-bold text-cocoa">{c.label}</span>
                  <span className="mt-1 block text-xs text-cocoa-soft">{c.blurb}</span>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Reveal className="flex items-end justify-between">
          <div>
            <h2 className="flex items-center gap-2 font-display text-3xl font-extrabold text-cocoa sm:text-4xl">
              Meilleures ventes <GiPeanut className="text-roast-600" />
            </h2>
            <p className="mt-2 text-cocoa-soft">Les sacs que tout le monde s'arrache.</p>
          </div>
          <Link
            to="/shop"
            className="font-display font-bold text-roast-600 hover:text-roast-700 sm:hidden"
          >
            Tout →
          </Link>
        </Reveal>
        <Stagger
          className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.09}
          amount={0.08}
        >
          {featured.map((p) => (
            <StaggerItem key={p.id}>
              <ProductCard product={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* How pickup works */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-roast-900 via-roast-800 to-roast-700 px-6 py-14 shadow-candy sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-roast-500/40 blur-3xl" />

            <div className="relative">
              <p className="text-center font-display text-sm font-extrabold uppercase tracking-[0.2em] text-amber-400">
                Simple comme bonjour
              </p>
              <h2 className="mt-2 text-center font-display text-3xl font-extrabold text-white sm:text-4xl">
                Comment fonctionne le retrait
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-center text-white/70">
                Pas de file d'attente. Commandez en ligne, passez, et dégustez votre croquant.
              </p>

              <Stagger
                className="mt-12 grid gap-6 sm:grid-cols-3"
                stagger={0.12}
                amount={0.3}
                delay={0.1}
              >
                {[
                  {
                    icon: BsCartFill,
                    title: '1. Remplissez votre panier',
                    text: 'Choisissez vos noix, Takis, chips et une boisson fraîche. Modifiez autant de fois que vous voulez.',
                  },
                  {
                    icon: BsClock,
                    title: '2. Commandez pour retrait',
                    text: 'Donnez-nous les détails — nom, téléphone et heure. Aucun paiement en ligne requis.',
                  },
                  {
                    icon: GiGiftTrap,
                    title: '3. Récupérez et partez',
                    text: 'On emballe votre sac frais et il vous attend. Croquez !',
                  },
                ].map((s, i) => {
                  const Icon = s.icon
                  return (
                    <StaggerItem key={s.title}>
                      <div className="group relative h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-amber-400/40 hover:bg-white/10 hover:shadow-candy">
                        <span className="pointer-events-none absolute -top-3 right-6 font-display text-6xl font-extrabold text-white/10 transition group-hover:text-amber-400/30">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-300 text-2xl text-roast-900 shadow-candy">
                          <Icon />
                        </span>
                        <h3 className="mt-5 font-display text-xl font-bold text-white">
                          {s.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/70">{s.text}</p>
                      </div>
                    </StaggerItem>
                  )
                })}
              </Stagger>

              <div className="mt-12 flex justify-center">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 px-10 py-4 font-display text-lg font-bold text-roast-900 shadow-candy transition duration-300 hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
                >
                  <BsCartFill /> Lancer votre commande
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  )
}