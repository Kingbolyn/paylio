import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('bg-shimmer animate-shimmer rounded-xl bg-[length:200%_100%]', className)} />
  )
}

export function SkeletonBalance() {
  return (
    <div className="flex flex-col items-center gap-3 py-2">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-14 w-52" />
      <Skeleton className="h-4 w-20" />
    </div>
  )
}

export function SkeletonTransaction() {
  return (
    <div className="flex items-center gap-3 px-5 py-3">
      <Skeleton className="h-10 w-10 flex-shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
      <Skeleton className="h-3.5 w-16" />
    </div>
  )
}

export function SkeletonCard() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-line bg-mist p-5">
      <div className="flex items-start justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <Skeleton className="h-8 w-36" />
      <div className="flex gap-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  )
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={cn('h-3.5', i === lines - 1 ? 'w-3/4' : 'w-full')} />
      ))}
    </div>
  )
}
