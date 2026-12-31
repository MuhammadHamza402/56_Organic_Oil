// Mock product data. Replace `image` with a real photo path (e.g. '/images/mustard.jpg')
// and the placeholder bottle will be swapped for the photo automatically.
export type Category = 'hair'

export interface Variant { size: string; price: number; compareAt?: number }

export interface Product {
  slug: string
  name: string
  category: Category
  short: string
  description: string
  benefits: string[]
  variants: Variant[]
  color: string // placeholder bottle colour
  image?: string
  featured?: boolean
  bestSeller?: boolean
  rating: number
  reviews: number
}

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All Hair Oils' },
  { id: 'hair', label: 'Hair Oils' },
]

export const products: Product[] = [
  {
    slug: 'extra-virgin-coconut-oil', name: 'Extra Virgin Coconut Oil', category: 'hair',
    short: 'Silky coconut oil for natural hair and scalp care.',
    description: 'Cold-extracted from fresh coconut kernels. Naturally fragrant and free of bleaching or deodorising.',
    benefits: ['Nourishes dry hair', 'Supports scalp care', 'Unrefined and fragrant'],
    variants: [{ size: '250 ml', price: 1100 }, { size: '500 ml', price: 2000, compareAt: 2300 }, { size: '1 L', price: 3800 }],
    color: '#8fb8a0', featured: true, bestSeller: true, rating: 4.9, reviews: 268,
  },
  {
    slug: 'sweet-almond-oil', name: 'Sweet Almond Oil', category: 'hair',
    short: 'Light, gentle oil for hair and daily self-care.',
    description: 'Cold-pressed from sweet almonds. Absorbs quickly and leaves skin soft without a greasy feel.',
    benefits: ['Rich in vitamin E', 'Light, non-greasy', 'Gentle for sensitive skin'],
    variants: [{ size: '100 ml', price: 1300 }, { size: '250 ml', price: 2900, compareAt: 3200 }],
    color: '#e6c58f', featured: true, bestSeller: true, rating: 4.8, reviews: 189,
  },
  {
    slug: 'cold-pressed-black-seed-hair-oil', name: 'Black Seed Hair Oil', category: 'hair',
    short: 'Traditional black seed oil for scalp massage.',
    description: 'Cold-pressed from carefully cleaned black seeds. A traditional favourite for nourishing scalp massage and daily hair routines.',
    benefits: ['Traditional hair care oil', 'Suitable for scalp massage', 'No additives or preservatives'],
    variants: [{ size: '100 ml', price: 1500 }, { size: '250 ml', price: 3300 }],
    color: '#3b2a1a', featured: true, bestSeller: true, rating: 4.9, reviews: 241,
  },
  {
    slug: 'wellness-duo-gift-set', name: 'Skin & Hair Duo Set', category: 'hair',
    short: 'Almond and coconut oils in a gift-ready set.',
    description: 'A pair of 100 ml bottles for skin and hair, packed in a neat box.',
    benefits: ['2 x 100 ml bottles', 'Travel friendly', 'Gift-ready box'],
    variants: [{ size: 'Set of 2', price: 2200, compareAt: 2600 }],
    color: '#b97a7a', rating: 4.8, reviews: 61,
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

export const testimonials = [
  { name: 'Mahnoor H.', city: 'Lahore', text: 'Coconut oil has become my weekly hair mask. It leaves my hair soft and shiny.', rating: 5 },
  { name: 'Sana M.', city: 'Islamabad', text: 'Almond oil is light and absorbs quickly. It does not feel sticky.', rating: 5 },
  { name: 'Hamza R.', city: 'Karachi', text: 'Black seed oil feels pure. I use it for scalp massage twice a week.', rating: 5 },
  { name: 'Hira S.', city: 'Hyderabad', text: 'The duo set is convenient. Both oils fit easily into my routine.', rating: 5 },
  { name: 'Bilal A.', city: 'Multan', text: 'Coconut oil made my dry hair feel smoother and easier to manage.', rating: 4 },
  { name: 'Zoya N.', city: 'Islamabad', text: 'Almond oil is easy to apply before washing and washes out well.', rating: 5 },
  { name: 'Usman T.', city: 'Karachi', text: 'Good quality black seed oil and quick delivery.', rating: 5 },
  { name: 'Ayesha K.', city: 'Lahore', text: 'The coconut oil smells fresh and my hair feels softer after use.', rating: 5 },
  { name: 'Ali Z.', city: 'Hyderabad', text: 'Almond oil is gentle. I use it on my beard and hair.', rating: 4 },
  { name: 'Eman F.', city: 'Multan', text: 'The duo set is perfect for daily routine and travel.', rating: 5 },
  { name: 'Daniyal M.', city: 'Islamabad', text: 'I massage black seed oil into my scalp on weekends.', rating: 5 },
  { name: 'Iqra B.', city: 'Karachi', text: 'Coconut oil works well on my long hair. A small amount is enough.', rating: 5 },
  { name: 'Saad J.', city: 'Lahore', text: 'Almond oil is light and my hair feels less dry before shampoo.', rating: 4 },
  { name: 'Rida P.', city: 'Hyderabad', text: 'The duo set is a good gift. Both oils feel natural.', rating: 5 },
  { name: 'Fahad Q.', city: 'Multan', text: 'Black seed oil is strong and packed securely.', rating: 5 },
  { name: 'Mariam V.', city: 'Islamabad', text: 'Almond oil is now my regular pre-wash treatment.', rating: 5 },
  { name: 'Omar C.', city: 'Karachi', text: 'Coconut oil is smooth and natural for hair and beard.', rating: 5 },
  { name: 'Laiba D.', city: 'Lahore', text: 'Hair feels softer after coconut oil mask. Delivery was on time.', rating: 5 },
  { name: 'Ahmed U.', city: 'Hyderabad', text: 'Traditional black seed smell. Good for scalp massage.', rating: 4 },
  { name: 'Komal E.', city: 'Multan', text: 'Duo set has both oils I needed. Great for deep conditioning.', rating: 5 },
]
