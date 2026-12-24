'use client'

import { useEffect, useRef } from 'react'

/** Lets a physical keyboard drive an on-screen keypad. Typing in a field is left alone. */
export function useKeypad(press: (key: string) => void) {
  const latest = useRef(press)
  useEffect(() => {
    latest.current = press
  })

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.ctrlKey || e.metaKey || e.altKey) return
      if (/^[0-9.]$/.test(e.key)) latest.current(e.key)
      else if (e.key === 'Backspace') latest.current('⌫')
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])
}
