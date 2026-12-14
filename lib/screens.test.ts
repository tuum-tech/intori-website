import assert from 'node:assert/strict'
import test from 'node:test'
import { currentScreen, type ScreenSlot } from './screens'

const slot: ScreenSlot = {
  dated: { src: '/dated.jpg', alt: 'Dated', until: new Date('2026-12-21T05:00:00Z') },
  undated: { src: '/undated.jpg', alt: 'Undated' },
}

test('a dated screen shows until the moment it goes out of date, then the undated one', () => {
  assert.deepEqual(currentScreen(slot, new Date('2026-12-21T04:59:59Z')), { src: '/dated.jpg', alt: 'Dated' })
  assert.deepEqual(currentScreen(slot, new Date('2026-12-21T05:00:00Z')), { src: '/undated.jpg', alt: 'Undated' })
  assert.deepEqual(currentScreen(slot, new Date('2027-01-04T15:00:00Z')), { src: '/undated.jpg', alt: 'Undated' })
})

test('the screen passed to the page carries no Date, so it serializes as a prop', () => {
  assert.deepEqual(Object.keys(currentScreen(slot, new Date('2026-12-14T15:00:00Z'))).sort(), ['alt', 'src'])
})
