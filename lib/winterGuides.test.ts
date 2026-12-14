import assert from 'node:assert/strict'
import { test } from 'node:test'

import { WINTER_END } from './raleighGuides'
import { WINTER_GUIDES, WINTER_GUIDE_PATHS, currentWinterGroups, isWinterGuideSlug } from './winterGuides'

const DATE = /^\d{4}-\d{2}-\d{2}$/

test('every winter pick is dated inside the break and links to an https organizer page', () => {
  for (const guide of Object.values(WINTER_GUIDES)) {
    assert.ok(guide.groups.length === 3, guide.name)
    for (const group of guide.groups) {
      assert.match(group.until, DATE)
      assert.ok(group.until <= WINTER_END, `${guide.name} ${group.heading}`)
      assert.ok(group.picks.length > 0, `${guide.name} ${group.heading}`)
      for (const pick of group.picks) {
        assert.match(pick.lastDate, DATE)
        assert.ok(pick.lastDate >= '2026-12-19' && pick.lastDate <= group.until, `${pick.title} ${pick.lastDate}`)
        assert.equal(new URL(pick.source).protocol, 'https:')
        assert.doesNotMatch(`${pick.details} ${pick.note}`, /!|\b(am|pm)\b/)
      }
    }
    for (const school of guide.schoolLinks) assert.equal(new URL(school.url).protocol, 'https:')
  }
})

test('picks drop off after their last date and the guide empties after the break', () => {
  const atlanta = WINTER_GUIDES.atlanta
  const all = currentWinterGroups(atlanta, '2026-12-19')
  assert.equal(all.length, 3)
  const later = currentWinterGroups(atlanta, '2026-12-20')
  assert.ok(!later[0].picks.some(pick => pick.title === 'Holiday Family Bingo'))
  assert.equal(currentWinterGroups(atlanta, '2026-12-25')[0].heading, 'December 25–27')
  for (const guide of Object.values(WINTER_GUIDES)) assert.equal(currentWinterGroups(guide, '2027-01-04').length, 0)
})

test('guide slugs and paths', () => {
  assert.ok(isWinterGuideSlug('tampa-bay'))
  assert.ok(!isWinterGuideSlug('raleigh-durham'))
  assert.ok(!isWinterGuideSlug('toString'))
  assert.deepEqual(WINTER_GUIDE_PATHS, [
    '/things-to-do-with-kids/atlanta/winter-break',
    '/things-to-do-with-kids/orlando/winter-break',
    '/things-to-do-with-kids/tampa-bay/winter-break',
  ])
})
