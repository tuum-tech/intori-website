import assert from 'node:assert/strict'
import test from 'node:test'
import { parsePublicPickItem, currentPicks, picksRevalidation } from './publicPicks'
import { dropInInfo, whenLabel } from './publicPicksView'

const raw = {
  id: '0123456789abcdef', slug: 'open-studio', title: 'Open Studio',
  timePrecision: 'instant', startIso: '2026-12-18T15:00:00Z', endIso: '2026-12-18T23:00:00Z',
  localDate: '2026-12-18', timeZone: 'America/New_York', placeName: 'Sample Library',
  latitude: 33.75, longitude: -84.39, nearestTown: 'Atlanta', audience: 'kids', ageBands: [],
  cost: 'free', booking: { kind: 'unknown', url: null },
  organizer: { name: 'Sample Library', url: 'https://example.org/event' },
  checkedAtIso: '2026-12-18T14:00:00Z', expiresAtIso: '2026-12-18T23:00:00Z',
  dropIn: { lastEntryIso: '2026-12-18T22:00:00Z' },
}

test('last entry shortens cache time, not published program hours', () => {
  const item = parsePublicPickItem(raw)!
  const info = dropInInfo(item)!
  assert.equal(info.endLabel, '6:00 PM')
  assert.equal(info.entryLabel, '5:00 PM')
  assert.equal(picksRevalidation([item], new Date(info.lastEntry! - 5000)), 5)
  assert.equal(picksRevalidation([item], new Date(info.until - 100)), 1)
  assert.equal(currentPicks([item], new Date(info.lastEntry!)).length, 1)
  assert.equal(currentPicks([item], new Date(info.until - 1)).length, 1)
  assert.equal(currentPicks([item], new Date(info.until)).length, 0)
  assert.match(whenLabel(item), /10:00 AM to 6:00 PM/)
})

test('an earlier freshness deadline wins and a partial drop-in cannot invent hours', () => {
  const expiry = '2026-12-18T16:00:00Z'
  const item = parsePublicPickItem({ ...raw, expiresAtIso: expiry, dropIn: { lastEntryIso: null } })!
  assert.equal(dropInInfo(item)?.until, Date.parse(expiry))
  assert.equal(currentPicks([item], new Date(expiry)).length, 0)
  for (const change of [{ endIso: null }, { dropIn: {} }, { timePrecision: 'day' }, { booking: { kind: 'ticket' } },
    { booking: { kind: 'register' } }, { cost: 'paid' }, { dropIn: { lastEntryIso: 'invalid' } },
    { dropIn: { lastEntryIso: raw.startIso } }, { dropIn: { lastEntryIso: '2026-12-19T01:00:00Z' } }]) {
    assert.equal(parsePublicPickItem({ ...raw, ...change }), null)
  }
  assert.equal(dropInInfo(parsePublicPickItem({ ...raw, dropIn: undefined })!), null)
})

test('local labels follow venue dates over midnight and the daylight saving boundary', () => {
  const item = parsePublicPickItem({ ...raw, localDate: '2026-03-07', startIso: '2026-03-08T04:00:00Z',
    endIso: '2026-03-08T07:30:00Z', dropIn: { lastEntryIso: null } })!
  assert.equal(dropInInfo(item)?.endLabel, '3:30 AM on Mar 8')
})
