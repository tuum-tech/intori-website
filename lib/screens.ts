// App screens that print a date stay on the site only while that date is
// current. Each one names the moment it goes out of date and an undated screen
// from the same shoot to show from then on, so a missed re-shoot never leaves
// last week's dates on intori.com.

export type Screen = { src: string; alt: string }

export type ScreenSlot = {
  dated: Screen & { until: Date }
  undated: Screen
}

export function currentScreen(slot: ScreenSlot, now: Date = new Date()): Screen {
  const { src, alt } = now.getTime() < slot.dated.until.getTime() ? slot.dated : slot.undated
  return { src, alt }
}
