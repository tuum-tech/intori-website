// Holiday season on the marketing site (founder, Nov 16 2026): light holiday
// touches until the end of the year, because families are looking for holiday
// things to do. Ends at midnight New York time on Jan 1, when the new-calendar
// season below takes over. Only server-rendered pages read this per request;
// a static page would freeze whatever was true at build time.
export const HOLIDAY_SEASON_ENDS = new Date('2027-01-01T05:00:00Z')

export function isHolidaySeason(now: Date = new Date()): boolean {
  return now.getTime() < HOLIDAY_SEASON_ENDS.getTime()
}

// Gift season on /family-screen (Dec 2026 audit): people unwrapping a wall
// calendar or family screen search for how to set it up. Until midnight New
// York time on Jan 16, the page greets them as new owners. The page is ISR,
// so this flips within its revalidate window.
export const GIFT_SEASON_ENDS = new Date('2027-01-16T05:00:00Z')

export function isGiftSeason(now: Date = new Date()): boolean {
  return now.getTime() < GIFT_SEASON_ENDS.getTime()
}

// New-calendar season (Dec 2026 audit): in January people start a new calendar
// or set up one they were given, and look for things to put on it. From the end
// of the holiday season until midnight New York time on Feb 1, the homepage
// asks "New calendar for 2027?" above the primary line, the hero week's Friday
// outing is ice skating, and the share card shows a January week.
export const NEW_CALENDAR_SEASON_ENDS = new Date('2027-02-01T05:00:00Z')

export function isNewCalendarSeason(now: Date = new Date()): boolean {
  return !isHolidaySeason(now) && now.getTime() < NEW_CALENDAR_SEASON_ENDS.getTime()
}

export type SiteSeason = 'holiday' | 'new-calendar' | null

export function siteSeason(now: Date = new Date()): SiteSeason {
  if (isHolidaySeason(now)) return 'holiday'
  if (isNewCalendarSeason(now)) return 'new-calendar'
  return null
}
