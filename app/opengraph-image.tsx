import { shareImage } from '@/components/brand/share-image'

export const runtime = 'edge'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Paylio. Money, made simple.'

export default async function Image() {
  return shareImage('Money, made simple.')
}
