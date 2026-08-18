import type { IconType } from 'react-icons'
import { GiPeanut, GiChiliPepper, GiChipsBag, GiSodaCan, GiGiftTrap, GiChocolateBar, GiNoodles } from 'react-icons/gi'
import { BsLightningCharge } from 'react-icons/bs'

export type CategoryId = string

export const PRODUCT_ICONS: Record<string, IconType> = {
  peanut: GiPeanut,
  chili: GiChiliPepper,
  chips: GiChipsBag,
  soda: GiSodaCan,
  gift: GiGiftTrap,
  chocolate: GiChocolateBar,
  noodles: GiNoodles,
  lightning: BsLightningCharge,
}

export type IconKey = keyof typeof PRODUCT_ICONS

export function iconForKey(key?: string): IconType {
  return (key && PRODUCT_ICONS[key]) || GiPeanut
}

export interface Category {
  id: string
  label: string
  blurb: string
  icon: IconType
  iconKey?: string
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
  category: string
  icon: IconType
  iconKey?: string
  gradient: string
  image?: string
  badge?: 'Meilleure vente' | 'Nouveau' | 'Tendance'
  sizes: SizeOption[]
  flavors: FlavorOption[]
  weighted?: boolean
  pricePer100g?: number
  rating: number
  reviews: number
  ingredients: string
  allergens: string[]
  featured?: boolean
}

export type StoredProduct = Omit<Product, 'icon'> & { iconKey: string }
export type StoredCategory = Omit<Category, 'icon'> & { iconKey: string }

export const WEIGHT_MIN_GRAMS = 10
export const WEIGHT_MAX_GRAMS = 1000
export const WEIGHT_DEFAULT_GRAMS = 100
export const WEIGHT_SIZE_ID = 'weight'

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
    id: 'cacahuetes-grillees',
    name: 'Cacahuètes grillées',
    tagline: 'Le croquant classique, grillé chaque matin.',
    description:
      'Cacahuètes torréfiées à la maison, salées et ultra-croquantes. Achetées au poids, préparées à votre goût.',
    category: 'nuts',
    icon: GiPeanut,
    gradient: 'from-amber-300 via-amber-200 to-roast-200',
    badge: 'Meilleure vente',
    sizes: [],
    weighted: true,
    pricePer100g: 60,
    flavors: [
      { id: 'salees', label: 'Salées' },
      { id: 'nature', label: 'Nature' },
    ],
    rating: 4.8,
    reviews: 214,
    ingredients: 'Cacahuètes, huile végétale, sel marin.',
    allergens: ['Contient des arachides', 'Fabriqué dans un atelier manipulant des fruits à coque'],
    featured: true,
  },
  {
    id: 'amandes-grillees',
    name: 'Amandes grillées',
    tagline: 'Douces, grillées, prêtes à croquer.',
    description:
      'Amandes entières torréfiées lentement pour révéler leurs arômes. Servies au poids.',
    category: 'nuts',
    icon: GiPeanut,
    gradient: 'from-amber-400 via-amber-300 to-roast-200',
    sizes: [],
    weighted: true,
    pricePer100g: 180,
    flavors: [
      { id: 'grillees', label: 'Grillées' },
      { id: 'nature', label: 'Nature' },
    ],
    rating: 4.7,
    reviews: 98,
    ingredients: 'Amandes entières.',
    allergens: ['Contient des fruits à coque'],
  },
  {
    id: 'pistaches',
    name: 'Pistaches',
    tagline: 'Le petit vert qui fait craquer.',
    description:
      'Pistaches sélectionnées, salées ou nature. Une poignée ne suffit jamais.',
    category: 'nuts',
    icon: GiPeanut,
    gradient: 'from-emerald-300 via-amber-200 to-roast-200',
    badge: 'Tendance',
    sizes: [],
    weighted: true,
    pricePer100g: 350,
    flavors: [
      { id: 'salees', label: 'Salées' },
      { id: 'nature', label: 'Nature' },
    ],
    rating: 4.9,
    reviews: 156,
    ingredients: 'Pistaches, sel (version salée).',
    allergens: ['Contient des fruits à coque', 'Contient des pistaches'],
    featured: true,
  },
  {
    id: 'cajou',
    name: 'Noix de cajou',
    tagline: 'Crémeuses, grillées, irrésistibles.',
    description:
      'Noix de cajou entières, grillées à sec pour un croquant fondant. Servies au poids.',
    category: 'nuts',
    icon: GiPeanut,
    gradient: 'from-cream via-amber-200 to-roast-200',
    sizes: [],
    weighted: true,
    pricePer100g: 280,
    flavors: [
      { id: 'nature', label: 'Nature' },
      { id: 'grillees-salees', label: 'Grillées salées' },
    ],
    rating: 4.7,
    reviews: 87,
    ingredients: 'Noix de cajou, huile végétale, sel (version salée).',
    allergens: ['Contient des fruits à coque'],
  },
  {
    id: 'noix-cerneaux',
    name: 'Noix en cerneaux',
    tagline: 'L’onctueux des montagnes.',
    description:
      'Cerneaux de noix frais et légèrement grillés. Parfaits à la poignée ou sur un bol de glace.',
    category: 'nuts',
    icon: GiPeanut,
    gradient: 'from-roast-300 via-amber-200 to-cream',
    sizes: [],
    weighted: true,
    pricePer100g: 200,
    flavors: [{ id: 'nature', label: 'Nature' }],
    rating: 4.6,
    reviews: 64,
    ingredients: 'Cerneaux de noix.',
    allergens: ['Contient des fruits à coque'],
  },
  {
    id: 'noisettes',
    name: 'Noisettes',
    tagline: 'Le croquant doré du jardin.',
    description:
      'Noisettes entières, grillées ou nature. Un en-cas gourmand et croquant.',
    category: 'nuts',
    icon: GiPeanut,
    gradient: 'from-amber-400 via-amber-300 to-roast-200',
    sizes: [],
    weighted: true,
    pricePer100g: 250,
    flavors: [
      { id: 'grillees', label: 'Grillées' },
      { id: 'nature', label: 'Nature' },
    ],
    rating: 4.7,
    reviews: 52,
    ingredients: 'Noisettes entières.',
    allergens: ['Contient des fruits à coque'],
  },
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
      { id: 'regular', label: 'Format · 56g', price: 200 },
      { id: 'big', label: 'Grand sac · 240g', price: 608 },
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
      { id: 'regular', label: 'Format · 56g', price: 200 },
      { id: 'big', label: 'Grand sac · 240g', price: 608 },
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
      { id: 'cup', label: 'Bol · 1 portion', price: 338 },
      { id: 'pack', label: 'Pack de 5', price: 1350 },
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
      { id: 'cup', label: 'Bol · 1 portion', price: 405 },
      { id: 'pack', label: 'Pack de 5', price: 1620 },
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
      { id: 'cup', label: 'Bol · 1 portion', price: 405 },
      { id: 'pack', label: 'Pack de 5', price: 1620 },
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
      { id: 'single', label: 'Unitaire', price: 200 },
      { id: 'pack', label: 'Pack de 6', price: 1080 },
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
      { id: 'small', label: 'Petit · 50g', price: 338 },
      { id: 'big', label: 'Grand · 200g', price: 945 },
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
    sizes: [{ id: 'can', label: 'Tube · 200g', price: 405 }],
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
    sizes: [{ id: 'can', label: 'Tube · 200g', price: 405 }],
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
      { id: 'can', label: 'Canette · 250ml', price: 270 },
      { id: 'big', label: 'Grande · 355ml', price: 338 },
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
    sizes: [{ id: 'bottle', label: 'Bouteille · 330ml', price: 200 }],
    flavors: [{ id: 'nature', label: 'Nature' }],
    rating: 4.5,
    reviews: 37,
    ingredients: 'Eau minérale naturelle gazeuse.',
    allergens: ['Aucun'],
  },
]

export function formatPrice(n: number): string {
  return `${Math.round(n).toLocaleString('fr-FR')} DA`
}

export function serializeProducts(products: Product[]): StoredProduct[] {
  return products.map((p) => ({
    ...p,
    icon: undefined,
    iconKey: p.iconKey ?? Object.entries(PRODUCT_ICONS).find(([, I]) => I === p.icon)?.[0] ?? 'peanut',
  })) as unknown as StoredProduct[]
}

export function deserializeProducts(stored: StoredProduct[]): Product[] {
  return stored.map((p) => ({ ...p, icon: iconForKey(p.iconKey) }))
}

export function serializeCategories(categories: Category[]): StoredCategory[] {
  return categories.map((c) => ({
    ...c,
    icon: undefined,
    iconKey: c.iconKey ?? Object.entries(PRODUCT_ICONS).find(([, I]) => I === c.icon)?.[0] ?? 'peanut',
  })) as unknown as StoredCategory[]
}

export function deserializeCategories(stored: StoredCategory[]): Category[] {
  return stored.map((c) => ({ ...c, icon: iconForKey(c.iconKey) }))
}
