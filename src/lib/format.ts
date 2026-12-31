import { brand } from '../config/brand'

export const formatPrice = (n: number) => `${brand.currency} ${n.toLocaleString('en-PK')}`

export const discountPercent = (price: number, compareAt?: number) =>
  compareAt && compareAt > price ? Math.round(((compareAt - price) / compareAt) * 100) : 0
