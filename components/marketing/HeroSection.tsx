import Link from 'next/link'
import PayloLogo from '@/components/marketing/PayloLogo'
import { Daylight } from '@/components/ui'

export default function HeroSection() {
  return (
    <Daylight className="px-5 pt-16 lg:px-8 lg:pt-[72px]">
      <div className="mx-auto grid max-w-7xl gap-12 pt-14 lg:min-h-[calc(100vh-72px)] lg:grid-cols-[1.35fr_1fr] lg:gap-8 lg:pt-0">
        <div className="flex max-w-2xl flex-col justify-center lg:pb-16">
          <h1 className="text-[47px] leading-none tracking-[-0.045em] sm:text-6xl lg:text-[clamp(64px,7.4vw,98px)]">
            You move fast.
            <br />
            Your money should too.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-snug lg:text-xl">
            Instant transfers to any Nigerian bank. Spending analytics that actually make sense.
            Card controls you can audit.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/demo/home"
              className="in-light-main inline-flex h-14 items-center rounded-[14px] px-7 text-base font-medium transition-colors"
            >
              Open the demo
            </Link>
            <Link
              href="/product"
              className="in-light-quiet inline-flex h-14 items-center rounded-[14px] px-6 text-base font-medium transition-colors"
            >
              Explore product
            </Link>
          </div>

          <p className="mt-4 text-[15px]">Sample account, sample money. Try every screen.</p>
        </div>

        <div className="relative mx-auto h-[420px] w-[300px] lg:mr-0 lg:h-auto lg:w-[380px]">
          <Phone />
        </div>
      </div>
    </Daylight>
  )
}

/** A still of the demo's home screen, cropped by the bottom of the hero. */
function Phone() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[640px] overflow-hidden rounded-[36px] bg-white text-[13px] leading-snug text-navy shadow-[0_0_0_7px_#0b1e3d,0_40px_70px_-20px_#0b1e3d80] lg:top-20 lg:h-[840px] lg:text-[15px]"
    >
      <Daylight horizon className="px-5 pb-16 pt-5">
        <div className="flex items-center justify-between font-medium">
          <PayloLogo size={24} />
          <span>Adebayo</span>
        </div>
        <p className="mt-10">Available balance</p>
        <p className="text-[38px] font-medium tabular-nums leading-tight tracking-[-0.045em] lg:text-5xl">
          ₦487,350
        </p>
        <p>Main account, ending 6789</p>
        <p className="mt-4 flex gap-5">
          <span>
            In <strong className="font-semibold">₦770K</strong>
          </span>
          <span>
            Out <strong className="font-semibold">₦163.4K</strong>
          </span>
        </p>
      </Daylight>

      <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2 px-5 font-medium">
        <span className="rounded-xl bg-navy py-3 text-center text-white">Send</span>
        <span className="rounded-xl bg-mist py-3 text-center">Top up</span>
        <span className="rounded-xl bg-mist py-3 text-center">History</span>
      </div>

      <div className="px-5 pt-4">
        {[
          ['Bolt', '8:14 AM', '-₦2,800'],
          ['Salary', 'Yesterday', '+₦450,000'],
          ['Shoprite', '2 days ago', '-₦12,500'],
          ['Netflix', '3 days ago', '-₦4,600'],
          ['Chicken Republic', '3 days ago', '-₦6,200'],
        ].map(([name, time, amount]) => (
          <div key={name} className="flex items-center justify-between py-3">
            <span className="font-medium">
              {name}
              <span className="block font-normal text-soft">{time}</span>
            </span>
            <span
              className={`font-medium tabular-nums ${amount?.startsWith('+') ? 'text-teal' : ''}`}
            >
              {amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
