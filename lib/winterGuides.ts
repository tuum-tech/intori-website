import { ATLANTA_WINTER_CAMPAIGN, ORLANDO_WINTER_CAMPAIGN, TAMPA_WINTER_CAMPAIGN, type GuideCampaign } from './appLinks'
import { PICKS_BASE_PATH } from './publicPicks'

// Winter break 2026–27 guides for Atlanta, Orlando and Tampa Bay, built like
// Raleigh–Durham's (lib/raleighGuides.ts). Every pick was checked on its
// organizer's own page on Dec 14 2026 for this season's dates, hours and price.
// A pick drops off after lastDate, a group after until.

export type WinterPick = { title: string; details: string; note: string; source: string; lastDate: string }
export type WinterGroup = { heading: string; until: string; picks: WinterPick[] }
export type WinterGuide = {
  name: string
  title: string
  description: string
  lede: string
  campaign: GuideCampaign
  schoolLinks: { label: string; url: string }[]
  groups: WinterGroup[]
}
export const WINTER_GUIDES = {
  'atlanta': {
    name: 'Atlanta',
    title: 'Winter break activities for kids in Atlanta',
    description: 'Find Atlanta winter break plans by date, from free library programs and a Noon Year’s Eve to garden lights and the aquarium, with costs and organizer links.',
    lede: 'Find a few good options by day, from free library programs to holiday lights. Check the organizer’s hours and booking details before going.',
    campaign: ATLANTA_WINTER_CAMPAIGN,
    schoolLinks: [
      { label: 'Atlanta Public Schools calendar', url: 'https://resources.finalsite.net/images/v1765379078/atlantapublicschoolsus/dyfacecbkuogwsftacsu/2026-2028_student_calendar.pdf' },
    ],
    groups: [
      {
        heading: 'December 19–24',
        until: '2026-12-24',
        picks: [
          {
            title: 'Rudolph the Red-Nosed Reindeer puppet show',
            details: 'Atlanta · Dec 19–20 and 22–24, morning shows · From $35, includes the museum and a puppet-making workshop · Ages 4 and up',
            note: 'A 60-minute puppet version of the 1964 TV special at the Center for Puppetry Arts in Midtown. Show times are 10 a.m. or 11:45 a.m. depending on the day, so pick yours when you book; the last shows are Dec 26–27, with none on Christmas Day.',
            source: 'https://puppet.org/programs/rudolph-the-red-nosed-reindeer/',
            lastDate: '2026-12-24',
          },
          {
            title: 'Garden Lights, Holiday Nights',
            details: 'Atlanta · Nightly, 5 p.m.–midnight, last entry 11 p.m. · Priced by night, up to $59.95 adults and $56.95 ages 3–12; 2 and under free · All ages',
            note: 'A walk-through light show at the Atlanta Botanical Garden, open every night including Dec 24 and 25. General admission must be bought before the day you go; entry after 9:30 p.m. costs $39.95 for adults and $36.95 for kids.',
            source: 'https://atlantabg.org/plan-your-visit/atlanta-garden-calendar/garden-lights-holiday-nights/',
            lastDate: '2026-12-24',
          },
          {
            title: 'Holiday Family Bingo',
            details: 'Atlanta · Sat, Dec 19, 3:30–5:30 p.m. · Free · All ages',
            note: 'Family bingo with prizes and light refreshments at the Cleveland Avenue Library in southwest Atlanta. Fulton County libraries are closed Dec 24–26.',
            source: 'https://fulcolibrary.bibliocommons.com/events/6ae8aebede300e00451e9f00',
            lastDate: '2026-12-19',
          },
          {
            title: 'Winter Solstice: A Celebration of Winter',
            details: 'Atlanta · Mon, Dec 21, 10:45 a.m.–1:45 p.m. · Free · Kids',
            note: 'Holiday games, crafts, movies and a photo booth at the Adamsville-Collier Heights Library on Martin Luther King Jr. Drive SW. No sign-up is listed.',
            source: 'https://fulcolibrary.bibliocommons.com/events/6b0efed2dd9a8c0062773950',
            lastDate: '2026-12-21',
          },
        ],
      },
      {
        heading: 'December 25–27',
        until: '2026-12-27',
        picks: [
          {
            title: 'WinterTide at Georgia Aquarium',
            details: 'Atlanta · Fri, Dec 25, noon–6 p.m.; Sat–Sun, Dec 26–27, 9 a.m.–9 p.m. · $57.99–$64.99 by date; 2 and under free · All ages',
            note: 'The aquarium is open on Christmas Day, and its holiday program is included with admission. A Family Fun Zone runs 10 a.m.–4 p.m. on Dec 26 and 27; buy dated tickets ahead.',
            source: 'https://www.georgiaaquarium.org/holidays-at-georgia-aquarium/',
            lastDate: '2026-12-27',
          },
          {
            title: 'Lights of Life',
            details: 'Marietta · Dec 25–27, 5–9 p.m. (Sat, Dec 26 until 10 p.m.) · $15 per car · All ages',
            note: 'A drive-through light display on the Life University campus, open every night through Dec 31, rain or shine. Pay at the entrance by cash or card; Santa\'s last night is Dec 24.',
            source: 'https://www.life.edu/about/lights-of-life/',
            lastDate: '2026-12-27',
          },
        ],
      },
      {
        heading: 'December 28–January 3',
        until: '2027-01-03',
        picks: [
          {
            title: 'Noon Year\'s Eve Celebration',
            details: 'Roswell · Wed, Dec 30, 11:30 a.m.–12:30 p.m. · Free · Kids',
            note: 'Crafts, games and dancing at the East Roswell Library, ending with a countdown to noon. Children under 9 need an adult with them, and Fulton County libraries are closed Dec 31–Jan 2.',
            source: 'https://fulcolibrary.bibliocommons.com/v2/events/6aeced679d27a0004555fa07',
            lastDate: '2026-12-30',
          },
          {
            title: 'Zoo Year\'s Eve',
            details: 'Atlanta · Thu, Dec 31, 11 a.m.–4 p.m. · Included with zoo admission, priced by date; members and under 3 free · All ages',
            note: 'Countdowns every hour from noon to 4 p.m. at Zoo Atlanta in Grant Park, with music, crafts and bounce houses. Last zoo entry is 3:30 p.m.',
            source: 'https://zooatlanta.org/event/zoo-years-eve/',
            lastDate: '2026-12-31',
          },
          {
            title: 'New Year\'s Bubble Bash',
            details: 'Atlanta · Thu, Dec 31, sessions 9:30–11:30 a.m., 12:30–2:30 p.m. or 3:30–5:30 p.m. · $25 per person, $10 members; babies under 1 free · Best for ages 8 and under',
            note: 'Bubbles, a DJ and a bubble-wrap countdown at the Children\'s Museum of Atlanta downtown. Tickets are sold online only, not at the door, and babies still need a free ticket.',
            source: 'https://childrensmuseumatlanta.org/bubblebash/',
            lastDate: '2026-12-31',
          },
          {
            title: 'WinterTide at Georgia Aquarium',
            details: 'Atlanta · Dec 28–Jan 3, opens 9 a.m. (10 a.m. on Jan 1), closing time varies · $57.99–$62.99 by date; 2 and under free · All ages',
            note: 'Holiday programs are included with admission, and the Family Fun Zone runs 10 a.m.–4 p.m. every day except Dec 31. Check the closing time for your date; it ranges from 6 p.m. to 9 p.m.',
            source: 'https://www.georgiaaquarium.org/holidays-at-georgia-aquarium/',
            lastDate: '2027-01-03',
          },
        ],
      },
    ],
  },
  'orlando': {
    name: 'Orlando',
    title: 'Winter break activities for kids in Orlando',
    description: 'Find Orlando winter break plans by date, from free shows at Lake Eola and library crafts to an Afternoon Year’s Eve, with costs and organizer links.',
    lede: 'Find a few good options by day, from free shows downtown to an Afternoon Year’s Eve. Check the organizer’s hours and booking details before going.',
    campaign: ORLANDO_WINTER_CAMPAIGN,
    schoolLinks: [
      { label: 'Orange County Public Schools calendar', url: 'https://www.ocps.net/110680_3' },
    ],
    groups: [
      {
        heading: 'December 19–24',
        until: '2026-12-24',
        picks: [
          {
            title: 'Holiday movie night at Lake Eola: A Christmas Story',
            details: 'Orlando · Sat, Dec 19, 7–9 p.m. · Free',
            note: 'A free outdoor screening on the East Lawn at Lake Eola Park, so bring blankets or lawn chairs. The organizers suggest arriving early to visit Santa at the Eola House and the Merry Market.',
            source: 'https://www.downtownorlando.com/Fun/Events/Holiday-Movies-at-Lake-Eola-Park-A-Christmas-Story',
            lastDate: '2026-12-19',
          },
          {
            title: 'A Grinchy Holiday Celebration and Craft Day at Leu Gardens',
            details: 'Orlando · Mon, Dec 21, 10 a.m.–1 p.m. · $15 adults, $10 ages 4–17, under 4 free · All ages',
            note: 'The Grinch visits, and kids make a snowman ornament or decorate a mini wreath to take home. Crafts are included with garden admission, and the gardens do not accept cash.',
            source: 'https://www.leugardens.org/Events/Calendar-of-Events/A-Grinchy-Holiday-Celebration-and-Craft-Day',
            lastDate: '2026-12-21',
          },
          {
            title: 'Family Fun: Snowflake Painting at South Trail Branch Library',
            details: 'Orlando · Wed, Dec 23, 11 a.m.–noon · Free · Families',
            note: 'Families paint a snowflake together to decorate for winter. Registration is required and seats are limited; all Orange County libraries close Dec 24 and 25.',
            source: 'https://attend.ocls.org/event/17533543',
            lastDate: '2026-12-23',
          },
        ],
      },
      {
        heading: 'December 25–27',
        until: '2026-12-27',
        picks: [
          {
            title: 'Eola Wonderland Christmas Tree Show',
            details: 'Orlando · Nightly, Dec 25–27, shows at 5:45, 6:45, 7:45, 8:45 and 9:45 p.m. · Free',
            note: 'The city\'s Christmas tree at Lake Eola Park lights up in time with music, near East Washington Street and North Rosalind Avenue. It runs every night through Jan 6, Christmas Day included.',
            source: 'https://www.orlando.gov/Events/Eola-Wonderland-Christmas-Tree-Show-2026',
            lastDate: '2026-12-27',
          },
          {
            title: 'Family Fun: Movie and Make at South Creek Branch Library',
            details: 'Orlando · Sat, Dec 26, 2–3 p.m. · Free · Families',
            note: 'Families watch a film and make a craft inspired by it. Register on the library\'s page because seats are limited.',
            source: 'https://attend.ocls.org/event/17570619',
            lastDate: '2026-12-26',
          },
          {
            title: 'Dinos In Lights at Orlando Science Center',
            details: 'Orlando · Sat–Sun, Dec 26–27, shows every 30 minutes 11 a.m.–3:30 p.m. · $22 ages 2–12, $29 adults online',
            note: 'Four-minute music and light shows in the DinoDigs hall, included with general admission; doors close during each show, so arrive a few minutes early. The center is closed Dec 24 and 25, and tickets cost $3 more at the door.',
            source: 'https://www.osc.org/holidays/',
            lastDate: '2026-12-27',
          },
        ],
      },
      {
        heading: 'December 28–January 3',
        until: '2027-01-03',
        picks: [
          {
            title: 'Afternoon Year\'s Eve at Orlando Science Center',
            details: 'Orlando · Thu, Dec 31, 11 a.m.–4 p.m. · $22 ages 2–12, $29 adults online',
            note: 'A daytime New Year\'s party with crafts, Kids Town activities and a live planetarium show, ending with a countdown. The page lists no fee beyond general admission.',
            source: 'https://www.osc.org/holidays/',
            lastDate: '2026-12-31',
          },
          {
            title: 'Holidays at Leu Gardens',
            details: 'Orlando · Daily, Dec 28–Jan 3, 9 a.m.–4 p.m., last entry 3 p.m. · $15 adults, $10 ages 4–17, under 4 free',
            note: 'A daytime walk past poinsettia displays, with eight hidden yetis for kids to find. The evening Dazzling Nights light show needs a separate ticket.',
            source: 'https://www.leugardens.org/Events/Calendar-of-Events/Holidays-at-Leu-Gardens',
            lastDate: '2027-01-03',
          },
          {
            title: 'Holiday Projection Show in Heritage Square',
            details: 'Orlando · Nightly, Dec 28–Jan 3, 5:30–10 p.m., every 15 minutes · Free',
            note: 'A 10-minute show projected onto the Orange County Regional History Center at 65 East Central Boulevard. It runs nightly through Jan 4, including New Year\'s Eve and New Year\'s Day.',
            source: 'https://www.downtownorlando.com/Fun/Events/Holidays-in-Heritage-Square-2026-Projection',
            lastDate: '2027-01-03',
          },
          {
            title: 'Family Fun: Chalk Art at Alafaya Branch Library',
            details: 'Orlando · Sat, Jan 2, 10:15–11:15 a.m. · Free · Families',
            note: 'Families decorate the library sidewalks with chalk designs. Register on the library\'s page; all Orange County libraries are closed Dec 31 and Jan 1.',
            source: 'https://attend.ocls.org/event/17781980',
            lastDate: '2027-01-02',
          },
        ],
      },
    ],
  },
  'tampa-bay': {
    name: 'Tampa Bay',
    title: 'Winter break activities for kids in Tampa Bay',
    description: 'Find Tampa Bay winter break plans by date, from free holiday lights and festivals to New Year’s at noon for kids, with costs and organizer links.',
    lede: 'Find a few good options by day, from free garden lights to a New Year’s countdown at noon. Check the organizer’s hours and booking details before going.',
    campaign: TAMPA_WINTER_CAMPAIGN,
    schoolLinks: [
      { label: 'Hillsborough County Public Schools calendar', url: 'https://www.hillsboroughschools.org/page/calendar26-27/' },
      { label: 'Pinellas County Schools calendar', url: 'https://www.pcsb.org/calendars2/2026-2027-calendars/2026-2027-student-calendar' },
    ],
    groups: [
      {
        heading: 'December 19–24',
        until: '2026-12-24',
        picks: [
          {
            title: 'Jingle Bell Family Fun Fest',
            details: 'Clearwater · Sat, Dec 19, 10 a.m.–5 p.m. · Free',
            note: 'A city holiday festival at Coachman Park with holiday characters, contests, local vendors and food trucks. Parking in the downtown city garages is free on weekends.',
            source: 'https://www.myclearwater.com/Events-and-Meetings/Jingle-Bell-Family-Fun-Fest',
            lastDate: '2026-12-19',
          },
          {
            title: 'Children\'s Theatre: The Wind in the Willows',
            details: 'Tampa (Westchase) · Sat, Dec 19, 11 a.m.–noon · Free · Ages 4 and up',
            note: 'A musical stage adaptation of the children\'s novel at the Maureen B. Gauzza Public Library. Tickets are handed out at the library 30 minutes before the show, first come, first served.',
            source: 'https://attend.hcplc.org/event/17685547',
            lastDate: '2026-12-19',
          },
          {
            title: 'Christmas in the Wild at ZooTampa',
            details: 'Tampa · Dec 19–23, 4–10 p.m. · $34.95 plus fees; members free · 2 and under free',
            note: 'Holiday lights, music, animal experiences and shows at the zoo in the evening, with a photo spot with Santa. The zoo closes at 4 p.m. on Dec 24 and is closed on Christmas Day.',
            source: 'https://zootampa.org/events/christmas-in-the-wild/',
            lastDate: '2026-12-23',
          },
          {
            title: 'Holiday Lights in the Gardens',
            details: 'Largo · Nightly, 5:30–9:30 p.m. · Free; $10 suggested donation per person over 12 · Stroller friendly',
            note: 'A walk-through display of more than a million lights at the Florida Botanical Gardens, with live entertainment each night and free parking off Ulmerton and Walsingham roads. Weather closures are posted on the Foundation\'s Facebook page.',
            source: 'https://flbgfoundation.org/holiday-lights',
            lastDate: '2026-12-24',
          },
        ],
      },
      {
        heading: 'December 25–27',
        until: '2026-12-27',
        picks: [
          {
            title: 'Christmas in the Wild at ZooTampa',
            details: 'Tampa · Sat–Sun, Dec 26–27, 4–9 p.m. · $34.95 plus fees; members free · 2 and under free',
            note: 'The zoo is closed on Christmas Day, and the lights close an hour earlier after Christmas. The last nights are Dec 28–30, also 4–9 p.m.',
            source: 'https://zootampa.org/events/christmas-in-the-wild/',
            lastDate: '2026-12-27',
          },
          {
            title: 'Christmas Tidings at the Florida Aquarium',
            details: 'Tampa · Sat–Sun, Dec 26–27, 9 a.m.–6 p.m. · $44.70 adults, $37.95 ages 3–11 online · Under 3 free',
            note: 'Holiday trees, crafts, costumed divers and visits with Santa, who is at the aquarium daily Dec 26–Jan 3; it is all included with admission. The aquarium is closed on Christmas Day, and ticket prices change by date.',
            source: 'https://www.flaquarium.org/news-events/attend-an-event/calendar/christmas-tidings/',
            lastDate: '2026-12-27',
          },
          {
            title: 'Holiday Lights in the Gardens',
            details: 'Largo · Nightly, 5:30–9:30 p.m. · Free; $10 suggested donation per person over 12 · Stroller friendly',
            note: 'The Foundation lists the lights as open every night through Jan 3 and does not list a Christmas closure. Check its Facebook page before going on Christmas night or in bad weather.',
            source: 'https://flbgfoundation.org/holiday-lights',
            lastDate: '2026-12-27',
          },
        ],
      },
      {
        heading: 'December 28–January 3',
        until: '2027-01-03',
        picks: [
          {
            title: 'New Year\'s at Noon at Great Explorations',
            details: 'St. Petersburg · Thu, Dec 31, 10 a.m.–2 p.m. · $18; members $12',
            note: 'A dance party, New Year\'s activities and a countdown to noon with a confetti cannon at the children\'s museum. The museum says the event tends to sell out, so buy tickets ahead; it is closed on Jan 1.',
            source: 'https://greatex.org/event/new-years-at-noon-4/',
            lastDate: '2026-12-31',
          },
          {
            title: 'Downtown Countdown at the Glazer Children\'s Museum',
            details: 'Tampa · Thu, Dec 31, 9:30 a.m.–3 p.m. · Included with admission: $27.95, Florida residents $22.95, under 1 free',
            note: 'Crafts, New Year\'s traditions from around the world and a balloon drop every hour. From 9:30 to 10:30 a.m. the lights and sound are turned down for a sensory-friendly hour, and the museum closes at 3 p.m. that day.',
            source: 'https://glazermuseum.org/signature-events/downtown-countdown/',
            lastDate: '2026-12-31',
          },
          {
            title: 'Quantum Countdown at MOSI',
            details: 'Tampa · Thu, Dec 31, 10 a.m.–4 p.m. · $27 ages 3 and up; members $7 · All ages',
            note: 'A planetarium countdown show at noon or on the hour through 4 p.m., plus stomp rockets, science demos, mini-golf and a cider toast. You choose your planetarium time at check-in, and tickets are non-refundable.',
            source: 'https://mosi.org/event/quantum-countdown/',
            lastDate: '2026-12-31',
          },
          {
            title: 'Holiday Lights in the Gardens',
            details: 'Largo · Nightly through Sun, Jan 3, 5:30–9:30 p.m. · Free; $10 suggested donation per person over 12 · Stroller friendly',
            note: 'The last night of the season is Jan 3. Weather closures are posted on the Foundation\'s Facebook page.',
            source: 'https://flbgfoundation.org/holiday-lights',
            lastDate: '2027-01-03',
          },
        ],
      },
    ],
  },
} satisfies Record<string, WinterGuide>

export type WinterGuideSlug = keyof typeof WINTER_GUIDES

export function isWinterGuideSlug(value: unknown): value is WinterGuideSlug {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(WINTER_GUIDES, value)
}

export function winterGuidePath(slug: WinterGuideSlug): string {
  return `${PICKS_BASE_PATH}/${slug}/winter-break`
}

export const WINTER_GUIDE_PATHS = (Object.keys(WINTER_GUIDES) as WinterGuideSlug[]).map(winterGuidePath)

/** The groups still ahead on `today` (YYYY-MM-DD), each with only the picks still ahead. */
export function currentWinterGroups(guide: WinterGuide, today: string): WinterGroup[] {
  return guide.groups
    .filter(group => group.until >= today)
    .map(group => ({ ...group, picks: group.picks.filter(pick => pick.lastDate >= today) }))
    .filter(group => group.picks.length > 0)
}
