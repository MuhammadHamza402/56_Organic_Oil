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
  cardVariant?: Variant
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
    variants: [{ size: '150 ml', price: 1499 }, { size: '200 ml', price: 1999 }],
    cardVariant: { size: '150 ml', price: 1499 },
    color: '#8fb8a0', featured: true, bestSeller: true, rating: 4.9, reviews: 268,
  },
  {
    slug: 'sweet-almond-oil', name: 'Sweet Almond Oil', category: 'hair',
    short: 'Light, gentle oil for hair and daily self-care.',
    description: 'Cold-pressed from sweet almonds. Absorbs quickly and leaves skin soft without a greasy feel.',
    benefits: ['Rich in vitamin E', 'Light, non-greasy', 'Gentle for sensitive skin'],
    variants: [{ size: '150 ml', price: 1799 }, { size: '200 ml', price: 2299 }],
    cardVariant: { size: '150 ml', price: 1499 },
    color: '#e6c58f', featured: true, bestSeller: true, rating: 4.8, reviews: 189,
  },
  {
    slug: 'cold-pressed-black-seed-hair-oil', name: 'Black Seed Hair Oil', category: 'hair',
    short: 'Traditional black seed oil for scalp massage.',
    description: 'Cold-pressed from carefully cleaned black seeds. A traditional favourite for nourishing scalp massage and daily hair routines.',
    benefits: ['Traditional hair care oil', 'Suitable for scalp massage', 'No additives or preservatives'],
    variants: [{ size: '150 ml', price: 1999 }, { size: '200 ml', price: 2499 }],
    cardVariant: { size: '150 ml', price: 1499 },
    color: '#3b2a1a', featured: true, bestSeller: true, rating: 4.9, reviews: 241,
  },
  {
    slug: 'wellness-duo-gift-set', name: 'Skin & Hair Duo Set', category: 'hair',
    short: 'Almond and coconut oils in a gift-ready set.',
    description: 'A pair of 100 ml bottles for skin and hair, packed in a neat box.',
    benefits: ['2 x 100 ml bottles', 'Travel friendly', 'Gift-ready box'],
    variants: [{ size: '2 x 100 ml', price: 2199 }, { size: '2 x 150 ml', price: 3199 }, { size: '2 x 200 ml', price: 4199 }],
    cardVariant: { size: '150 ml', price: 1499 },
    color: '#b97a7a', rating: 4.8, reviews: 61,
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

export const testimonials = [
  { name: 'Mahnoor', city: 'Lahore', text: 'Coconut oil has become my weekly hair mask. It leaves my hair soft and shiny.', rating: 5 },
  { name: 'Sana', city: 'Islamabad', text: 'Almond oil is light and absorbs quickly. It does not feel sticky.', rating: 5 },
  { name: 'Hamza', city: 'Karachi', text: 'Black seed oil feels pure. I use it for scalp massage twice a week.', rating: 5 },
  { name: 'Hira', city: 'Hyderabad', text: 'The duo set is convenient. Both oils fit easily into my routine.', rating: 5 },
  { name: 'Bilal', city: 'Multan', text: 'Coconut oil made my dry hair feel smoother and easier to manage.', rating: 4 },
  { name: 'Zoya', city: 'Islamabad', text: 'Almond oil is easy to apply before washing and washes out well.', rating: 5 },
  { name: 'Usman', city: 'Karachi', text: 'Good quality black seed oil and quick delivery.', rating: 5 },
  { name: 'Ayesha', city: 'Lahore', text: 'The coconut oil smells fresh and my hair feels softer after use.', rating: 5 },
  { name: 'Ali', city: 'Hyderabad', text: 'Almond oil is gentle. I use it on my beard and hair.', rating: 4 },
  { name: 'Eman', city: 'Multan', text: 'The duo set is perfect for daily routine and travel.', rating: 5 },
  { name: 'Daniyal', city: 'Islamabad', text: 'I massage black seed oil into my scalp on weekends.', rating: 5 },
  { name: 'Iqra', city: 'Karachi', text: 'Coconut oil works well on my long hair. A small amount is enough.', rating: 5 },
  { name: 'Saad', city: 'Lahore', text: 'Almond oil is light and my hair feels less dry before shampoo.', rating: 4 },
  { name: 'Rida', city: 'Hyderabad', text: 'The duo set is a good gift. Both oils feel natural.', rating: 5 },
  { name: 'Fahad', city: 'Multan', text: 'Black seed oil is strong and packed securely.', rating: 5 },
  { name: 'Mariam', city: 'Islamabad', text: 'Almond oil is now my regular pre-wash treatment.', rating: 5 },
  { name: 'Omar', city: 'Karachi', text: 'Coconut oil is smooth and natural for hair and beard.', rating: 5 },
  { name: 'Laiba', city: 'Lahore', text: 'Hair feels softer after coconut oil mask. Delivery was on time.', rating: 5 },
  { name: 'Ahmed', city: 'Hyderabad', text: 'Traditional black seed smell. Good for scalp massage.', rating: 4 },
  { name: 'Komal', city: 'Multan', text: 'Duo set has both oils I needed. Great for deep conditioning.', rating: 5 },
]
