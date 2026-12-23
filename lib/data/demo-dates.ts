// The sample data was written around this day. Every sample date is moved so
// this day becomes yesterday, which keeps Insights and history filled.
const LAST_SAMPLE_DAY = Date.UTC(2026, 5, 21)
const DAY_MS = 86_400_000

export function toDemoDate(sampleDate: string): string {
  const now = new Date()
  const yesterday = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - DAY_MS
  const shift = yesterday - LAST_SAMPLE_DAY
  return new Date(Date.parse(sampleDate) + shift).toISOString().slice(0, 10)
}
