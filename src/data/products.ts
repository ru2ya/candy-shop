import type { IconType } from 'react-icons'
import { GiPeanut, GiChiliPepper, GiChipsBag, GiSodaCan, GiGiftTrap, GiChocolateBar, GiNoodles } from 'react-icons/gi'
import { BsLightningCharge } from 'react-icons/bs'

export type CategoryId = 'nuts' | 'takis' | 'chips' | 'drinks' | 'energies' | 'chocolate' | 'noodles' | 'bundles'

export interface Category {
  id: CategoryId
  label: string
  blurb: string
  icon: IconType
}

export interface SizeOption {
  id: string
  label: string
  price: number
}

export interface FlavorOption {
  id: string
  label: string
}

export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  category: CategoryId
  icon: IconType
  gradient: string
  image?: string
  badge?: 'Meilleure vente' | 'Nouveau' | 'Tendance'
  sizes: SizeOption[]
  flavors: FlavorOption[]
  rating: number
  reviews: number
  ingredients: string
  allergens: string[]
  featured?: boolean
}

export const CATEGORIES: Category[] = [
  {
    id: 'nuts',
    label: 'Noix',
    blurb: 'Torréfiées chaque matin.',
    icon: GiPeanut,
  },
  {
    id: 'takis',
    label: 'Takis',
    blurb: 'Croquant de feu.',
    icon: GiChiliPepper,
  },
  {
    id: 'chips',
    label: 'Chips',
    blurb: 'Salées & ultra-croquantes.',
    icon: GiChipsBag,
  },
  {
    id: 'drinks',
    label: 'Boissons',
    blurb: 'Bien fraîches.',
    icon: GiSodaCan,
  },
  {
    id: 'energies',
    label: 'Énergie',
    blurb: 'Pour tenir la journée.',
    icon: BsLightningCharge,
  },
  {
    id: 'chocolate',
    label: 'Chocolat',
    blurb: 'Pour les envies sucrées.',
    icon: GiChocolateBar,
  },
  {
    id: 'noodles',
    label: 'Nouilles',
    blurb: 'Épicées & instantanées.',
    icon: GiNoodles,
  },
  {
    id: 'bundles',
    label: 'Paniers',
    blurb: 'Prêts à emporter.',
    icon: GiGiftTrap,
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'takis-blue-heat',
    name: 'Takis Blue Heat',
    tagline: 'Croquant bleu électrique avec un sacré coup de fouet.',
    description:
      'Tout le croquant enflammé de Fuego avec une attitude bleu vif. Amateurs de sensations : celui-ci brûle lentement et se fait remarquer en retard.',
    category: 'takis',
    icon: GiChiliPepper,
    gradient: 'from-roast-300 via-amber-300 to-roast-100',
    image: '/TAKIS-BLUE-HEAT.png',
    sizes: [
      { id: 'regular', label: 'Format · 56g', price: 1.5 },
      { id: 'big', label: 'Grand sac · 240g', price: 4.5 },
    ],
    flavors: [{ id: 'blue', label: 'Blue Heat' }],
    rating: 4.7,
    reviews: 188,
    ingredients:
      'Maïs, huile végétale, assaisonnement (piment en poudre, acide citrique, sel, sucre, colorants artificiels).',
    allergens: ['Contient du soja', 'Fabriqué dans un atelier manipulant du lait'],
    featured: true,
  },
  {
    id: 'takis-volcano',
    name: 'Takis Volcano',
    tagline: 'Le feu du volcan en pleine éruption.',
    description:
      'Chips roulées explosivement épicées. Pour ceux qui trouvent Fuego un peu doux.',
    category: 'takis',
    icon: GiChiliPepper,
    gradient: 'from-amber-400 via-amber-300 to-roast-200',
    image: '/takis-volcano.jfif',
    badge: 'Nouveau',
    sizes: [
      { id: 'regular', label: 'Format · 56g', price: 1.5 },
      { id: 'big', label: 'Grand sac · 240g', price: 4.5 },
    ],
    flavors: [{ id: 'volcano', label: 'Volcano' }],
    rating: 4.6,
    reviews: 39,
    ingredients: 'Maïs, huile végétale, assaisonnement (piment, acide citrique, sel, sucre).',
    allergens: ['Contient du soja'],
  },
  {
    id: 'buldak-spicy-noodles',
    name: 'Nouilles Buldak',
    tagline: 'Épicées, coréennes, intenses.',
    description:
      'Les fameuses nouilles coréennes ultra-épicées. Un bol instantané, un feu garanti.',
    category: 'noodles',
    icon: GiNoodles,
    gradient: 'from-roast-400 via-roast-300 to-amber-300',
    image: '/buldak.jfif',
    badge: 'Meilleure vente',
    sizes: [
      { id: 'cup', label: 'Bol · 1 portion', price: 2.5 },
      { id: 'pack', label: 'Pack de 5', price: 10 },
    ],
    flavors: [{ id: 'original', label: 'Original' }],
    rating: 4.8,
    reviews: 73,
    ingredients: 'Nouilles de blé, assaisonnement épicé au poulet, sauce piquante.',
    allergens: ['Contient du gluten', 'Contient du soja'],
    featured: true,
  },
  {
    id: 'buldak-cheese',
    name: 'Nouilles Buldak Fromage',
    tagline: 'Épicé ET fromager.',
    description:
      'Le piquant du Buldak adouci par une sauce fromagère crémeuse. Le combo parfait.',
    category: 'noodles',
    icon: GiNoodles,
    gradient: 'from-amber-300 via-amber-200 to-roast-200',
    image: '/buldak-cheese.png',
    badge: 'Nouveau',
    sizes: [
      { id: 'cup', label: 'Bol · 1 portion', price: 3 },
      { id: 'pack', label: 'Pack de 5', price: 12 },
    ],
    flavors: [{ id: 'cheese', label: 'Fromage' }],
    rating: 4.7,
    reviews: 44,
    ingredients: 'Nouilles de blé, sauce fromagère, assaisonnement épicé au poulet.',
    allergens: ['Contient du gluten', 'Contient du lait', 'Contient du soja'],
  },
  {
    id: 'buldak-rose',
    name: 'Nouilles Buldak Rose',
    tagline: 'La sauce rose tendance.',
    description:
      'La sauce crémeuse rosée, entre fromage et piquant. Un succès viral absolu.',
    category: 'noodles',
    icon: GiNoodles,
    gradient: 'from-amber-300 via-cream to-emerald-200',
    image: '/buldak-rose.png',
    badge: 'Nouveau',
    sizes: [
      { id: 'cup', label: 'Bol · 1 portion', price: 3 },
      { id: 'pack', label: 'Pack de 5', price: 12 },
    ],
    flavors: [{ id: 'rose', label: 'Rose' }],
    rating: 4.8,
    reviews: 51,
    ingredients: 'Nouilles de blé, sauce crème-épicée, poudre de poulet, fromage.',
    allergens: ['Contient du gluten', 'Contient du lait', 'Contient du soja'],
  },
  {
    id: 'kinderini',
    name: 'Kinderini',
    tagline: 'La gourmandise chocolatée de toujours.',
    description:
      'La barre chocolatée au lait incontournable. Parfaite pour une pause sucrée.',
    category: 'chocolate',
    icon: GiChocolateBar,
    gradient: 'from-amber-300 via-cream to-roast-200',
    image: '/kinderini.png',
    sizes: [
      { id: 'single', label: 'Unitaire', price: 1.5 },
      { id: 'pack', label: 'Pack de 6', price: 8 },
    ],
    flavors: [{ id: 'classic', label: 'Classique' }],
    rating: 4.7,
    reviews: 112,
    ingredients: 'Chocolat au lait, noisettes, sucre, lait en poudre.',
    allergens: ['Contient du lait', 'Contient des fruits à coque', 'Contient du soja'],
  },
  {
    id: 'toblerone',
    name: 'Toblerone',
    tagline: 'Le triangle suisse emblématique.',
    description:
      'Chocolat au lait et au miel, croquant aux nougatines. Le classique des sommets.',
    category: 'chocolate',
    icon: GiChocolateBar,
    gradient: 'from-amber-400 via-amber-300 to-roast-200',
    image: '/tobleron.png',
    sizes: [
      { id: 'small', label: 'Petit · 50g', price: 2.5 },
      { id: 'big', label: 'Grand · 200g', price: 7 },
    ],
    flavors: [{ id: 'milk', label: 'Lait & miel' }],
    rating: 4.8,
    reviews: 87,
    ingredients: 'Chocolat au lait, miel, amandes, blanc d’œuf, sucre.',
    allergens: ['Contient du lait', 'Contient des fruits à coque', 'Contient de l’œuf'],
    featured: true,
  },
  {
    id: 'pringles-original',
    name: 'Pringles Original',
    tagline: 'Le classique salé en tube.',
    description:
      'Chips en forme de voûte, salées à souhait. Impossible de s’arrêter.',
    category: 'chips',
    icon: GiChipsBag,
    gradient: 'from-amber-300 via-amber-200 to-roast-100',
    image: '/pringles-original.png',
    sizes: [{ id: 'can', label: 'Tube · 200g', price: 3 }],
    flavors: [{ id: 'original', label: 'Original' }],
    rating: 4.6,
    reviews: 61,
    ingredients: 'Pommes de terre déshydratées, huile végétale, sel, amidon.',
    allergens: ['Aucun'],
  },
  {
    id: 'pringles-sour-cream',
    name: 'Pringles Crème & Oignons',
    tagline: 'Onctueuses et savoureuses.',
    description: 'La saveur crème et oignons, signature de la marque.',
    category: 'chips',
    icon: GiChipsBag,
    gradient: 'from-amber-200 via-cream to-roast-200',
    image: '/pringles-sour-cream.png',
    sizes: [{ id: 'can', label: 'Tube · 200g', price: 3 }],
    flavors: [{ id: 'sour-cream', label: 'Crème & Oignons' }],
    rating: 4.7,
    reviews: 58,
    ingredients: 'Pommes de terre déshydratées, huile végétale, assaisonnement crème et oignons.',
    allergens: ['Contient du lait'],
  },
  {
    id: 'redbull',
    name: 'Red Bull',
    tagline: 'Red Bull donne des ailes.',
    description:
      'La boisson énergisante iconique, bien fraîche au frigo.',
    category: 'energies',
    icon: BsLightningCharge,
    gradient: 'from-amber-300 via-cream to-roast-100',
    image: '/redbull.png',
    badge: 'Tendance',
    sizes: [
      { id: 'can', label: 'Canette · 250ml', price: 2 },
      { id: 'big', label: 'Grande · 355ml', price: 2.5 },
    ],
    flavors: [{ id: 'original', label: 'Original' }],
    rating: 4.6,
    reviews: 129,
    ingredients: 'Eau gazeuse, sucre, caféine, taurine, vitamines B.',
    allergens: ['Aucun'],
    featured: true,
  },
  {
    id: 'perrier',
    name: 'Perrier',
    tagline: 'Eau gazeuse bien pétillante.',
    description:
      'L’eau pétillante emblématique, servie bien fraîche.',
    category: 'drinks',
    icon: GiSodaCan,
    gradient: 'from-emerald-200 via-cream to-amber-100',
    image: '/source-perrier.png',
    sizes: [{ id: 'bottle', label: 'Bouteille · 330ml', price: 1.5 }],
    flavors: [{ id: 'nature', label: 'Nature' }],
    rating: 4.5,
    reviews: 37,
    ingredients: 'Eau minérale naturelle gazeuse.',
    allergens: ['Aucun'],
  },
]

export const CATEGORY_MAP: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getFeatured(): Product[] {
  return PRODUCTS.filter((p) => p.featured)
}

export function relatedProducts(product: Product): Product[] {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id)
}

export function formatPrice(n: number): string {
  return `$${n.toFixed(2)}`
}
