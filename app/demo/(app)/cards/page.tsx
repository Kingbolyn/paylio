'use client'

import { useState } from 'react'
import { PageShell, PageTitle } from '@/components/layout'
import { PaymentCard, CardActions } from '@/components/cards'
import { useDemoStore } from '@/lib/demo-store'

export default function CardsPage() {
  const { cards } = useDemoStore()
  const [activeId, setActiveId] = useState(cards[0]!.id)
  const activeCard = cards.find((c) => c.id === activeId) ?? cards[0]!

  // The chosen card comes to the front of the stack
  const stack = [...cards.filter((c) => c.id !== activeId), activeCard]

  return (
    <PageShell hero={<PageTitle title="Cards" subtitle="Tap a card to bring it forward" />}>
      <div className="flex flex-col gap-6 pb-6">
        <div className="mx-5 lg:max-w-md [&>*:not(:last-child)]:-mb-[150px]">
          {stack.map((card) => (
            <PaymentCard
              key={card.id}
              card={card}
              isActive={card.id === activeId}
              onSelect={setActiveId}
            />
          ))}
        </div>

        <div className="px-5">
          <p className="mb-3 text-xs font-semibold text-soft">Card actions</p>
          <CardActions key={activeCard.id} card={activeCard} />
        </div>

        <div className="px-5">
          <button className="group flex h-14 w-full items-center justify-center gap-2 rounded-3xl border border-dashed border-line text-soft transition-all duration-150 hover:border-line hover:text-soft">
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-line text-xs transition-all group-hover:border-line">
              +
            </span>
            <span className="text-sm font-medium">Add new card</span>
          </button>
        </div>
      </div>
    </PageShell>
  )
}
