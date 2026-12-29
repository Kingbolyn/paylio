const stats = [
  { value: '5', label: 'Working demo screens' },
  { value: '7', label: 'Sample cards to manage' },
  { value: '4', label: 'Currencies to switch between' },
  { value: '₦0', label: 'Real money involved' },
]

export default function StatsStrip() {
  return (
    <section className="border-b border-line">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-12 md:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-[15px] text-soft">{s.label}</dt>
            <dd className="text-4xl font-medium tabular-nums tracking-tight lg:text-5xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
