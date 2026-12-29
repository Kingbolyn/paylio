import Link from 'next/link'
import { Daylight } from '@/components/ui'

export default function CtaBanner() {
  return (
    <Daylight className="px-5 py-24 text-center lg:py-32">
      <h2 className="text-4xl leading-[1.05] lg:text-6xl">
        You&apos;ve seen enough.
        <br />
        Time to try it.
      </h2>
      <p className="mx-auto mb-8 mt-5 max-w-xl text-lg">
        Open the demo. Send a transfer. Check your spending breakdown.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/demo/home"
          className="in-light-main inline-flex h-14 items-center rounded-[14px] px-7 font-medium transition-colors"
        >
          Open the demo
        </Link>
        <Link
          href="/about"
          className="in-light-quiet inline-flex h-14 items-center rounded-[14px] px-6 font-medium transition-colors"
        >
          About Paylio
        </Link>
      </div>
    </Daylight>
  )
}
