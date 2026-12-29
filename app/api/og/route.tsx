import { NextRequest } from 'next/server'
import { shareImage } from '@/components/brand/share-image'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  return shareImage(new URL(request.url).searchParams.get('title') ?? 'Money, made simple.')
}
