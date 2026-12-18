import assert from 'node:assert/strict'
import test from 'node:test'

import { PICKS_METROS, listingMetroFromPathname, listingPath, metroPath } from './publicPicks'

const listing = { slug: 'a-family-day', id: '1234567890abcdef' }

test('unavailable listings offer the guide for every supported area', () => {
  for (const metro of PICKS_METROS) {
    const path = listingPath(metro.slug, listing)
    assert.equal(listingMetroFromPathname(path), metro)
    assert.equal(listingMetroFromPathname(path + '/'), metro)
  }
})

test('the directory is the only fallback for unrelated, unknown or malformed paths', () => {
  const guide = metroPath('atlanta')
  const event = listingPath('atlanta', listing)
  for (const path of [
    '/', '/404', '/faq', guide, guide + '/', guide + '/winter-break', guide + '/broken-id',
    event + '/suffix', '/other' + event, event.replace('atlanta', 'unknown-city'),
    event.replace('atlanta', 'atlanta%2Fwilmington'), event.replace('atlanta', 'toString'),
    event.replace('atlanta', 'ATLANTA'), event.replace('atlanta', ''), event + '//',
    '/missing?next=' + event, 'https://other.example' + event,
  ]) {
    assert.equal(listingMetroFromPathname(path), null, path)
  }
})
