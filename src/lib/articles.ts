/**
 * Articles shown on /articles and /articles/$slug.
 *
 * Content lives here as plain data (no CMS) so a new article is one more entry
 * in `ARTICLES`. Bodies are small block lists rather than markdown so the page
 * can style every element with the site's own tokens.
 *
 * Text in `p` and `ul` blocks may contain inline links as [anchor](url).
 *
 * Keep copy free of em/en dashes, and avoid regulation specifics (seasons,
 * limits, retention rules): those change every year and the articles point
 * readers to Ryan or ODFW instead.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }
  | {
      type: 'img'
      src: string
      alt: string
      caption?: string
      /** Intrinsic size, so the browser reserves space before the file loads. */
      width: number
      height: number
      /** Infographic with text in it: shown full width, never height-capped, and tappable to open full size. */
      graphic?: boolean
    }
  | { type: 'faq'; items: { q: string; a: string }[] }
  | { type: 'cta'; label: string; href: string }

export type ArticleCategory = 'Salmon' | 'Steelhead' | 'Sturgeon' | 'Crabbing' | 'Trip Prep'

export type Article = {
  slug: string
  /** H1 and card title. */
  title: string
  /**
   * <title> tag when it should differ from the H1: long H1s otherwise become
   * the title verbatim (title = H1, and truncated past ~60 chars in results).
   * Keep under 60 characters with the keyword first.
   */
  seoTitle?: string
  /** Meta description when the excerpt runs past ~155 characters. */
  metaDescription?: string
  /** Shown on cards and as the meta description. */
  excerpt: string
  category: ArticleCategory
  /** ISO date (YYYY-MM-DD). */
  date: string
  readMins: number
  image: string
  imageAlt: string
  body: Block[]
}

export const CATEGORIES: ArticleCategory[] = [
  'Salmon',
  'Steelhead',
  'Sturgeon',
  'Crabbing',
  'Trip Prep',
]

/**
 * Newest content goes anywhere in the list: the pages sort by `date`.
 * The /articles page shows a "coming soon" state while this is empty.
 */
export const ARTICLES: Article[] = [
  {
    slug: 'columbia-river-fishing-report-october',
    title: 'Columbia River Fishing Report: October Coho Bite',
    excerpt:
      'Columbia River fishing report for October: coho are being kept, while Chinook and sturgeon go back in. The latest ODFW numbers, explained for your trip.',
    category: 'Salmon',
    date: '2026-10-27',
    readMins: 7,
    image: '/Gallery/opt/20230929_091400-scaled-full.webp',
    imageAlt:
      'Angler holding a coho salmon aboard a guide boat on the Columbia River in the Gorge',
    body: [
      {
        type: 'p',
        text: `Before the sun clears the hills, the boats are already out, small dark shapes on a flat, silver river. That is how a fall day starts on the Columbia, and it is still how the day starts in late October. This Columbia River fishing report for October draws on the numbers the state published on October 22, then turns them into something you can use if you are deciding whether to book a trip.`,
      },
      {
        type: 'img',
        src: '/Gallery/opt/rsw_1280h_960-3-full.webp',
        alt: 'Sunrise over the Columbia River with guide boats scattered across calm water',
        caption: 'Where the day starts',
        width: 1280,
        height: 960,
      },
      { type: 'h2', text: 'The Columbia River fishing report for October, in plain English' },
      {
        type: 'p',
        text: `ODFW's [Columbia Zone fishing report](https://myodfw.com/recreation-report/fishing-report/columbia-zone) covers the week ending October 17. It calls coho fishing fair to good near the mouths of some tributaries, and coho are the fish people are keeping.`,
      },
      {
        type: 'p',
        text: `Anglers kept 50 coho between Warrior Rock Lighthouse and Longview Bridge, and 81 in the Bonneville Pool. Buoy 10 added 16 kept and 13 released.`,
      },
      {
        type: 'p',
        text: `Chinook tell a different story. Anglers released them, and none were reported kept. The Gorge saw 51 Chinook released and the Bonneville Pool saw 39. Every sturgeon in the report went back in the water too.`,
      },
      {
        type: 'p',
        text: `One caution from ODFW itself: the agency says it is pausing parts of its Recreation Report during a revamp, so some zone details are thin right now. For anything that decides your trip, go to the sources linked at the bottom of this post rather than relying on a single week of counts.`,
      },
      { type: 'h2', text: 'How to read these numbers' },
      {
        type: 'p',
        text: `A weekly count reflects the anglers who fished that week. A low number can mean few boats were out rather than few fish in the river, and one week of weather can swing results either way.`,
      },
      {
        type: 'p',
        text: `Use the counts to spot a pattern, such as coho showing up near tributary mouths and in the Gorge. Then let a guide fill in what happened yesterday, because the fish move faster than a weekly report can.`,
      },
      { type: 'h2', text: 'Coho: where the action has been' },
      {
        type: 'p',
        text: `ODFW's [weekly recreation report](https://myodfw.com/recreation-report) says coho are moving upstream and that salmon fishing is good in bays and estuaries. On the Columbia, the kept counts from Longview up to the Bonneville Pool show where the fish have been biting this month.`,
      },
      {
        type: 'p',
        text: `Captain Ryan's own Oregon salmon calendar rates coho as excellent in October and good in November. Coho are aggressive, acrobatic and a lot of fun on lighter gear, which is why they suit families and first-time anglers so well.`,
      },
      {
        type: 'p',
        text: `A coho trip is also a good way to see how the day works before you commit to a bigger fish. Ryan handles the boat and the positioning. You handle the rod.`,
      },
      { type: 'h2', text: 'Fall Chinook: in the river, mostly released' },
      {
        type: 'p',
        text: `The Chinook are there. The report counts 90 of them released across the Gorge and the Bonneville Pool. Whether you may keep one on a given day depends on in-season rules, and those move quickly.`,
      },
      {
        type: 'p',
        text: `ODFW's [September 23 notice](https://myodfw.com/news/recreational-chinook-and-coho-fishing-days-added-columbia-river) shows how fast. It added weekend and midweek days in late September for Chinook and coho, then set unmarked coho retention upstream of west Puget Island for October 1 through 15. That window ended on October 15 as announced, so check for any extension before you plan around it.`,
      },
      {
        type: 'p',
        text: `Ryan's calendar rates fall Chinook excellent in October and good in November. To see what a day on the water includes, read the [fall Chinook trip page](/fall-chinook).`,
      },
      { type: 'h2', text: 'Sturgeon: released, and some are big' },
      {
        type: 'p',
        text: `Every sturgeon in the report was released. The Dalles Pool had 32 released: 3 sub-legal, 15 legal and 14 over-legal. John Day Pool had 7, with 4 legal and 3 over-legal.`,
      },
      {
        type: 'p',
        text: `The report sorts sturgeon by size. Sub-legal fish are under the keepable size, over-legal fish are above it, and legal fish fall in the size range where keeping may be allowed on open days. Big over-legal fish are the ones that make the photos.`,
      },
      {
        type: 'p',
        text: `Sturgeon retention is tightly controlled and set by the state, and most of our sturgeon fishing is catch and release. If a long fight and a photo are what you want, the [sturgeon trip page](/sturgeon) covers what to expect.`,
      },
      { type: 'h2', text: 'What a late-season day looks like on the boat' },
      {
        type: 'img',
        src: '/Gallery/opt/rsw_1280h_960-5-full.webp',
        alt: 'A family aboard the guide boat with rods set out behind it, waiting on the bite',
        caption: 'Rods out, waiting on the bite',
        width: 1280,
        height: 960,
      },
      {
        type: 'p',
        text: `In the photo above, a family has the rods set out behind the boat and is waiting on a bite. That is the shape of most salmon trips: lines in the water, a quiet stretch, then the rod loads.`,
      },
      {
        type: 'p',
        text: `Fall trips start with an early launch. Rods, tackle and coaching are all aboard, and your catch leaves filleted, cleaned and packed. You do not need experience. You do need warm layers and a rain jacket, because late October on the river is cold and often damp.`,
      },
      {
        type: 'p',
        text: `Ryan picks the river running best on your dates, which is why a call before you book is worth more than any calendar. Tell him who is coming and how much fishing experience the group has, and he will plan the day around that.`,
      },
      {
        type: 'img',
        src: '/Gallery/opt/Screenshot_20240922_164012_Messages-full.webp',
        alt: 'A woman and two teenage boys at the boat ramp holding six coho salmon',
        caption: 'Six silvers and a very full cooler',
        width: 1078,
        height: 922,
      },
      {
        type: 'p',
        text: `Bring a cooler if you are driving far. The full trip list, including what each outing costs, is on the [excursions page](/excursions) and the [pricing page](/pricing).`,
      },
      { type: 'h2', text: 'Planning ahead: November, December and steelhead' },
      {
        type: 'p',
        text: `Ryan's salmon calendar rates both coho and fall Chinook as good in November. In December it rates fall Chinook as fair and coho as poor, so the salmon window is closing as the year ends.`,
      },
      {
        type: 'p',
        text: `Winter steelhead pick up where salmon leave off. ODFW's [Northwest Zone page](https://myodfw.com/fishing/northwest-zone) says winter steelhead enter rivers from November or December and can continue through April, depending on fall rains. Ryan runs drift-boat steelhead trips on quiet water, described on the [winter steelhead page](/winter-steelhead).`,
      },
      {
        type: 'img',
        src: '/Gallery/opt/20200920_100218-scaled-full.webp',
        alt: 'A father and two young sons on the riverbank holding three salmon',
        caption: 'One dad, two boys, three fish',
        width: 1153,
        height: 2560,
      },
      {
        type: 'p',
        text: `If you fish trout as well, note that ODFW's October 22 report says many rivers close to trout fishing on October 31 to protect spawning and over-wintering fish.`,
      },
      { type: 'h2', text: 'Check these before you go' },
      {
        type: 'ul',
        items: [
          `Read the current [Oregon sport fishing regulations and updates](https://myodfw.com/articles/oregon-fishing-hunting-regulations-and-updates). Open sections and bag limits can change from week to week.`,
          `Check the latest counts in the [Columbia Zone report](https://myodfw.com/recreation-report/fishing-report/columbia-zone).`,
          `The Oregon Health Authority advises limiting consumption of some fish from parts of the Columbia River because of mercury and PCBs, including a Bonneville Dam advisory. ODFW's report carries the notice.`,
          `Ask Ryan what you need for your date when you book. He will tell you what is open.`,
        ],
      },
      { type: 'h2', text: 'Frequently asked questions' },
      {
        type: 'faq',
        items: [
          {
            q: 'What is biting on the Columbia River in late October?',
            a: `Coho. ODFW's October 22 report calls coho fishing fair to good near the mouths of some tributaries. Chinook and sturgeon were released, not kept.`,
          },
          {
            q: 'Can I keep a Chinook or sturgeon right now?',
            a: `The report shows only releases for both. Retention rules are set by the state and change in-season, so check the [regulations updates](https://myodfw.com/articles/oregon-fishing-hunting-regulations-and-updates) or ask Ryan before you go.`,
          },
          {
            q: 'When does winter steelhead fishing start?',
            a: `ODFW says winter steelhead enter rivers from November or December and can continue through April, depending on fall rains. See the [winter steelhead page](/winter-steelhead).`,
          },
          {
            q: 'Do I need fishing experience for a coho trip?',
            a: `No. Rods, tackle and coaching are aboard, and Ryan handles the boat. Beginners and kids are welcome.`,
          },
          {
            q: 'What should I bring on a fall trip?',
            a: `Warm layers, a rain jacket, non-slip shoes, snacks and a cooler for your fish. Rods, tackle and bait are aboard.`,
          },
          {
            q: 'How do I book a trip?',
            a: `Use the [contact page](/contact) or call (503) 936-9090 and tell Ryan your dates and who is coming.`,
          },
        ],
      },
      { type: 'cta', label: 'Book your trip with Ryan', href: '/contact' },
    ],
  },
  {
    slug: 'oregon-dungeness-crab-season',
    title: "Oregon Dungeness Crab Season: What's Open Right Now",
    excerpt:
      'Oregon Dungeness crab season right now: ocean crabbing is closed through Nov. 30, but bays are open. Here is what ODFW reports and the rules to know.',
    category: 'Crabbing',
    date: '2026-10-28',
    readMins: 7,
    image: '/crabpots.webp',
    imageAlt:
      'Two crabbers on a boat holding Dungeness crab beside blue crab pots on a misty Oregon bay',
    body: [
      {
        type: 'p',
        text: `If you are looking up Oregon Dungeness crab season this week, the answer comes in two parts. Ocean waters are closed to crabbing from October 16 through November 30. Bays, beaches, estuaries, tide pools, piers and jetties stay open all year, unless a toxin closure says otherwise.`,
      },
      {
        type: 'p',
        text: `Both facts come from ODFW's marine crabbing and clamming report, dated October 22. This post walks through that report and the state's other notices, so you know what to expect before you plan a trip or load the truck.`,
      },
      {
        type: 'img',
        src: '/crabtrip.webp',
        alt: 'A guest in a ball cap holding up two Dungeness crab on the deck of a boat under a blue sky',
        caption: 'Two keepers, straight out of the pot',
        width: 900,
        height: 1600,
      },
      { type: 'h2', text: 'What is open for crabbing this week' },
      {
        type: 'p',
        text: `Start with ODFW's [Crabbing and Clamming report](https://myodfw.com/recreation-report/crabbing-clamming-report). It says the ocean is closed to crabbing from October 16 to November 30, and that bays and the other inshore areas listed above are open year-round.`,
      },
      {
        type: 'p',
        text: `The Oregon Department of Agriculture tests for shellfish toxins and posts the results on its [shellfish closures page](https://www.oregon.gov/oda/food-safety/shellfish/pages/shellfish-closures.aspx). As of its October 19 update, sport crab harvest was open along the entire coast. Sport razor clamming was closed from the Washington border to the California border because of high domoic acid.`,
      },
      {
        type: 'p',
        text: `That razor clam closure does not apply to crab, but it is a good reminder that closures change. ODA says it tests at least twice a month, and reopening an area takes two consecutive results below the closure limit. Call the biotoxin hotline at 1-800-448-2474 before you harvest.`,
      },
      { type: 'h2', text: 'What crabbers are finding in the bays' },
      {
        type: 'p',
        text: `ODFW's October 22 report includes port-by-port notes, and they are mixed. Tillamook was slow from both a boat and the dock. Netarts was fair from both. Newport was fair from a boat and good for red rock crab from the dock. Waldport was fair from a boat and slow from the dock. Charleston was fair from both.`,
      },
      {
        type: 'p',
        text: `Two notes from the same report help explain the numbers. Heavy rain can raise river flows and push crabs toward saltier ocean water, so bay crabbing can be less successful for a while. And many crabs right now are soft, recently molted males that are still filling with meat and hardening their shells.`,
      },
      {
        type: 'p',
        text: `Put together, that suggests patience more than panic. A slow dock report after a rainy week does not mean the crab are gone.`,
      },
      { type: 'h2', text: 'Boat or dock: why the difference matters' },
      {
        type: 'p',
        text: `ODFW's port notes split the results into crabbing from a boat and crabbing from the dock, and the two often differ. At Newport, for example, boats were fair while the dock was good for red rock crab. At Waldport the pattern ran the other way around.`,
      },
      {
        type: 'p',
        text: `The reason is simple. A dock crabber works the water within reach of the pier. A boat can set pots on more ground and move them when a spot goes quiet. That flexibility is a big part of why a guided boat day can outfish a day on the dock, even when the dock report is slow.`,
      },
      {
        type: 'p',
        text: `Red rock crab is a different species from Dungeness, so a good red rock report at the dock does not tell you much about Dungeness. Read the notes closely before you decide what to expect.`,
      },
      { type: 'h2', text: 'The rules every crabber should know' },
      {
        type: 'p',
        text: `ODFW's [Dungeness crab page](https://myodfw.com/crabbing-clamming/species/dungeness-crab) is clear on the biggest one: only male crab 5-3/4 inches or larger may be kept. Females may not be kept. Measure every crab before it goes in the cooler.`,
      },
      {
        type: 'p',
        text: `On licensing, ODFW says shellfish licenses are available for youth and adults 12 and older. Daily limits and gear limits are not spelled out on those ODFW pages, so check the permanent regulations on [eRegulations](https://www.eregulations.com/oregon/fishing/) or ask ODFW directly through its [contact page](https://myodfw.com/contact-us).`,
      },
      {
        type: 'img',
        src: '/crabcatch.webp',
        alt: 'A white cooler packed with Dungeness crab on the deck of a boat',
        caption: 'Bring a bigger cooler than you think you need',
        width: 898,
        height: 1599,
      },
      { type: 'h2', text: 'A simple plan for your first crab day' },
      {
        type: 'ul',
        items: [
          `Check ODFW's weekly report and the ODA closures page in the week you plan to go. Conditions move quickly.`,
          `Decide how you want to crab: from a dock or bank, or on a guided boat with pots.`,
          `Get the right shellfish licenses sorted for everyone who needs one.`,
          `Pack a big cooler, warm layers and rain gear.`,
          `Measure every crab, return females, and keep only male crab that reach 5-3/4 inches.`,
        ],
      },
      {
        type: 'p',
        text: `None of this is complicated, but the order matters. Skipping the closure check or turning up without a license is the easiest way to spoil a day.`,
      },
      { type: 'h2', text: 'Why late fall and winter are worth planning around' },
      {
        type: 'p',
        text: `ODFW says fall and winter can be excellent times for crabbing and clamming. The ocean closure runs through November 30, so the plan for many people is simple: use the bays now, and look at ocean trips once the season reopens. Closures can change, so confirm the dates with ODFW before you book.`,
      },
      {
        type: 'p',
        text: `Crabbing is not the only fall option, either. If you want fish as well as shellfish, the Columbia coho bite is covered in our [Columbia River fishing report for October](/articles/columbia-river-fishing-report-october), and winter steelhead start entering rivers from November or December.`,
      },
      { type: 'h2', text: 'What a crab trip with Ryan looks like' },
      {
        type: 'p',
        text: `A [crab trip](/dungeness-crab) is the most hands-on day Ryan runs. You help drop the pots, you help pull them, and you sort what comes up. There is no technique to master and no waiting on a single bite, which is why families like it.`,
      },
      {
        type: 'ul',
        items: [
          `Pots, bait, gloves and handling are all provided.`,
          `Bring a cooler with room in it. Guests routinely underestimate this.`,
          `Dress warm, because the coast is cooler than inland, and wear a waterproof outer layer, because pulling pots is a wet job.`,
          `Wear non-slip footwear.`,
        ],
      },
      {
        type: 'p',
        text: `Crab trips start from $150 per person, with a $50 per person deposit to reserve your date. Details are on the [pricing page](/pricing). Crabbing windows are set by the state and shift from year to year, so Ryan will tell you exactly what is open on your dates when you call.`,
      },
      { type: 'h2', text: 'Check these before you go' },
      {
        type: 'ul',
        items: [
          `Read ODFW's weekly [Crabbing and Clamming report](https://myodfw.com/recreation-report/crabbing-clamming-report) for open areas and conditions.`,
          `Check the ODA [shellfish closures page](https://www.oregon.gov/oda/food-safety/shellfish/pages/shellfish-closures.aspx) or call 1-800-448-2474 for toxin closures.`,
          `Confirm limits and gear rules in the [Oregon fishing regulations](https://www.eregulations.com/oregon/fishing/).`,
          `Make sure everyone who needs a shellfish license has one.`,
        ],
      },
      { type: 'h2', text: 'Frequently asked questions' },
      {
        type: 'faq',
        items: [
          {
            q: 'Is ocean crabbing open in Oregon right now?',
            a: `No. ODFW's October 22 report says ocean waters are closed to crabbing from October 16 to November 30. Bays, beaches, estuaries, tide pools, piers and jetties are open all year unless closed for toxins.`,
          },
          {
            q: 'Can I keep female Dungeness crab?',
            a: `No. ODFW says only male crab 5-3/4 inches or larger may be kept, and females may not be kept.`,
          },
          {
            q: 'How big does a Dungeness crab have to be to keep?',
            a: `At least 5-3/4 inches, and it must be a male. Measure each crab before you keep it.`,
          },
          {
            q: 'Do I need a license to go crabbing?',
            a: `ODFW offers shellfish licenses for youth and adults 12 and older, and the [crab trip page](/dungeness-crab) says every participant needs the appropriate valid license. Ask Ryan if you are unsure what your group needs.`,
          },
          {
            q: 'How do I check whether crab is safe to harvest?',
            a: `Check ODA's [shellfish closures page](https://www.oregon.gov/oda/food-safety/shellfish/pages/shellfish-closures.aspx) or call the biotoxin hotline at 1-800-448-2474 before you harvest.`,
          },
          {
            q: 'How much does a guided crab trip cost?',
            a: `From $150 per person, with a $50 per person deposit. Pots, bait and handling gear are included. See the [pricing page](/pricing).`,
          },
        ],
      },
      { type: 'cta', label: 'Ask Ryan about a crab trip', href: '/contact' },
    ],
  },
  {
    slug: 'oregon-winter-steelhead-fishing-guide',
    seoTitle: 'Oregon Winter Steelhead Guide: Season & Rivers | Catching Chrome',
    title: 'Oregon Winter Steelhead Fishing Guide: What to Expect on the Water',
    excerpt:
      "Thinking about booking an Oregon winter steelhead fishing guide? Here's what the season, the coastal rivers, and a real day on the water look like.",
    category: 'Steelhead',
    date: '2026-10-29',
    readMins: 5,
    image: '/articles/winter-steelhead/cover.webp',
    imageAlt:
      'Illustration of a steelhead leaping on an Oregon coastal river at first light, with an empty drift boat, firs and winter rain',
    body: [
      {
        type: 'p',
        text: `Winter steelhead fishing is not an easy sell. The season runs through the coldest, wettest months of the year, and most trips start in the dark, long before the ramp parking lot fills up with anyone else. So why do so many anglers book an Oregon winter steelhead fishing guide every December anyway? Because a fresh winter fish on light tackle does something no other species in this river system does. It is never a numbers game. One good steelhead, hooked clean and fought all the way to the net, is the fish people are still describing to friends a year later.`,
      },
      { type: 'h2', text: 'Why anglers put up with the rain' },
      {
        type: 'p',
        text: `Winter steelhead earn their reputation the hard way. A fish this size should not fight like this. Hook one on light tackle or a fly rod and it will take line hard, change direction mid-run, and jump when you least expect it. Pound for pound, it is the hardest fighting fish most Oregon anglers will ever hold a rod against, and it is why so many people keep coming back to the same cold rivers every winter.`,
      },
      {
        type: 'p',
        text: `December through April is also the quiet season on the water. The summer crowds are gone, the boat ramps sit empty, and a January morning on a coastal tributary can feel like you have the whole river to yourself.`,
      },
      {
        type: 'img',
        src: '/Gallery/opt/20150222_084405-scaled-full.webp',
        alt: 'A smiling angler in a camo jacket holding a bright winter steelhead aboard a boat on a misty, tree-lined river',
        caption: 'Mist on the water, steel on the line',
        width: 1600,
        height: 900,
      },
      { type: 'h2', text: 'When the season actually runs' },
      {
        type: 'p',
        text: `Winter steelhead show up on Oregon's coastal tributaries from roughly December through April. ODFW puts winter-run timing a little wider, from November into April, and notes that Oregon's coastal streams are mostly winter-run.`,
      },
      {
        type: 'p',
        text: `These rivers rise and drop fast with the rain, sometimes overnight. Captain Ryan checks water levels a day or two before your trip and picks whichever tributary is actually fishable that week, running the lighter 18-foot Clackacraft where the water calls for it, rather than committing to one spot out of habit. That is a large part of what hiring a guide buys you on this trip: knowing which river is in shape this week, instead of driving out and hoping.`,
      },
      {
        type: 'img',
        src: '/articles/winter-steelhead/season-chart.webp',
        alt: 'Chart showing winter-run steelhead in Oregon coastal streams from November to April, with the typical guided trip season from December to April',
        width: 1800,
        height: 904,
        graphic: true,
      },
      { type: 'h2', text: 'Fly rod or light tackle, your call' },
      {
        type: 'p',
        text: `Some anglers want a fly rod in their hands for this one. Others want to drift bait or hardware on light conventional gear. Both approaches work on the coastal rivers Catching Chrome fishes, and both give you a real shot at a winter fish. Just mention your preference when you book. Captain Ryan rigs the boat for your choice ahead of time, so there is no guessing or re-rigging once you are on the water.`,
      },
      { type: 'h2', text: 'Wild fish go back, hatchery fish go home' },
      {
        type: 'p',
        text: `Some of the steelhead you hook on an Oregon coastal river will be wild, and in most coastal waters those go back in the water. Wild steelhead runs have been under real pressure for years, which is why release rules exist in the first place. [ODFW's steelhead page](https://myodfw.com/fishing/species/steelhead) is a good primer if you want the general picture before you go.`,
      },
      {
        type: 'p',
        text: `A hatchery fish, easy to spot by its missing adipose fin, is yours to keep where the river is open for hatchery harvest. It gets cleaned and bagged for you before you head home. Either way, every fish that comes aboard is handled carefully, and the ones headed back to the river go back fast, with as little time out of the water as possible.`,
      },
      {
        type: 'img',
        src: '/articles/winter-steelhead/wild-vs-hatchery.webp',
        alt: 'Illustration comparing a wild steelhead with its adipose fin intact and a hatchery steelhead with the adipose fin removed',
        width: 1800,
        height: 1280,
        graphic: true,
      },
      { type: 'h2', text: 'Is this your first trip with a guide?' },
      {
        type: 'p',
        text: `Winter steelhead is the most technical trip Catching Chrome runs, and it is worth saying that plainly before you book. If you have never been fishing with a guide before, a [shad trip](/american-shad) or a [salmon run](/fall-chinook) in season is usually the better place to start, since both give you steady action without needing much technique.`,
      },
      {
        type: 'p',
        text: `Save steelhead for when you are ready to be tested. The anglers who book this trip tend to come back for it every winter, because the challenge is most of the appeal.`,
      },
      {
        type: 'img',
        src: '/articles/winter-steelhead/which-trip.webp',
        alt: 'Comparison of American shad, fall Chinook and winter steelhead trips by season, skill level, pace of action and who each suits',
        width: 1800,
        height: 1040,
        graphic: true,
      },
      { type: 'h2', text: 'What to bring' },
      {
        type: 'p',
        text: `Pack for the weather you are actually fishing in, not the weather you wish you had. Real rain gear, not a windbreaker. Warm layers, with a spare pair of gloves tucked in a dry bag, because wet gloves ruin a morning fast. Non-slip, waterproof footwear for a boat deck in the rain. And bring a thermos. A cold January morning with hot coffee in hand is a different morning entirely.`,
      },
      {
        type: 'img',
        src: '/articles/winter-steelhead/packing-list.webp',
        alt: 'Winter steelhead packing list beside a river illustration: rain gear, warm layers, spare gloves, waterproof boots, a thermos and an Oregon license with tags',
        width: 1800,
        height: 872,
        graphic: true,
      },
      { type: 'h2', text: 'Booking a winter steelhead trip' },
      {
        type: 'p',
        text: `Winter steelhead trips run $250 per person, with a $50 per person deposit to hold your date. Weather and river conditions are always the captain's call, made with safety first, and a trip that gets postponed comes with a rain check rather than a lost day.`,
      },
      {
        type: 'p',
        text: `Winter dates move fast once the rivers start producing, so if a January or February weekend is what you are after, it is worth calling ahead rather than waiting until the week of. [Check availability for a winter steelhead trip](/winter-steelhead) or look over [full pricing for every trip Catching Chrome runs](/pricing) before you book.`,
      },
      {
        type: 'img',
        src: '/Gallery/opt/FullSizeRender-full.webp',
        alt: 'A bearded angler in a beanie holding a large winter steelhead in a drift boat on a cold river at dusk',
        caption: 'Why we fish in January',
        width: 1600,
        height: 1200,
      },
      {
        type: 'p',
        text: `Captain Ryan has been fishing these rivers for over forty years, rain included. Book early, dress for the weather, and come find out why the die-hards never miss this season.`,
      },
      { type: 'cta', label: 'Book a winter steelhead trip', href: '/contact' },
    ],
  },
  {
    slug: 'oregon-fall-chinook-salmon-fishing-guide',
    seoTitle: 'Oregon Fall Chinook Guide: Season & Rivers | Catching Chrome',
    title: 'Oregon Fall Chinook Salmon Fishing Guide: What to Expect on the Water',
    excerpt:
      "Planning an Oregon fall Chinook salmon trip? Here's when the run peaks, which rivers fish best, and what a real day with Catching Chrome looks like.",
    category: 'Salmon',
    date: '2026-11-12',
    readMins: 5,
    image: '/articles/fall-chinook/cover.webp',
    imageAlt:
      'Illustration of a fall Chinook salmon leaping on an Oregon river at sunrise, with autumn trees, mountains and a guide boat on the water',
    body: [
      {
        type: 'p',
        text: `Fall Chinook is the trip Catching Chrome builds its reputation on. Captain Ryan calls it the best pure king fishery of the year, and it is easy to see why once you are next to one. These are the biggest salmon he targets all season, chrome-bright and strong enough to make a rod tip disappear on the first run. If you have only got room for one guided salmon trip this year, this is usually the one people come back for.`,
      },
      { type: 'h2', text: 'When the Run Actually Peaks' },
      {
        type: 'p',
        text: `Fall Chinook fishing runs August through October, with the strongest fishing from late August through October. September is the sweet spot, and those dates tend to book up first, so a trip planned a season ahead has a real advantage over one booked the week before. Run size shifts year to year, so Captain Ryan is the one to call for a current read before you lock in a date.`,
      },
      {
        type: 'img',
        src: '/articles/fall-chinook/season-chart.webp',
        alt: 'Chart of the Oregon fall Chinook season showing the run from August to October and the strongest fishing from late August through October',
        width: 1800,
        height: 904,
        graphic: true,
      },
      { type: 'h2', text: 'The Rivers You Can Fish' },
      {
        type: 'p',
        text: `This is a Columbia River trip and a coastal river trip, not just one or the other. Catching Chrome fishes the Columbia alongside a handful of Oregon coastal rivers, including the Rogue, Umpqua, Wilson, Trask, Nestucca and Nehalem. Rather than committing to one river out of habit, Captain Ryan picks whichever water is fishing best for your dates and confirms the launch point before you arrive. That flexibility is a big part of what a guide buys you here, since these rivers can fish very differently from each other depending on flows and run timing.`,
      },
      {
        type: 'img',
        src: '/articles/fall-chinook/rivers.webp',
        alt: 'Schematic map of the rivers fished for fall Chinook: the Columbia plus the Nehalem, Wilson, Trask, Nestucca, Umpqua and Rogue',
        width: 1800,
        height: 1208,
        graphic: true,
      },
      { type: 'h2', text: 'What a Day Looks Like' },
      {
        type: 'p',
        text: `Trips start early, with rods already rigged and the boat ready when you arrive. Depending on the river and the tide stage, Captain Ryan runs the boat trolling, back-bouncing or anchor fishing, whichever technique the water calls for that day. You will fish from either a 22 foot sled or an 18 foot Clackacraft, and the gear changes with the boat and the river. Every rod, reel, piece of tackle and the bait itself is provided, and coaching is built in for anglers at any experience level, including a first hookset.`,
      },
      {
        type: 'img',
        src: '/articles/fall-chinook/techniques.webp',
        alt: 'Diagrams of trolling, back-bouncing and anchor fishing for Chinook, with a 22 foot sled and an 18 foot Clackacraft',
        width: 1400,
        height: 852,
        graphic: true,
      },
      { type: 'h2', text: "Know the Fish You're After" },
      {
        type: 'p',
        text: `Fall Chinook are the largest salmon Catching Chrome targets, though exact sizes shift from year to year with the run. Rather than quote a number that might not hold up, Captain Ryan would rather give you a current read on the run when you call to book. What does not change is the fight. A fresh fall king on the end of your line is a different animal than anything else most anglers in this system will hook that season.`,
      },
      { type: 'h2', text: 'License and Tags' },
      {
        type: 'p',
        text: `Anyone fishing needs a valid Oregon fishing license, along with a Combined Angling Tag to record what you keep. If your trip lands on the Columbia, you will also need a Columbia River Basin Endorsement, since that rule covers the Columbia and every river that feeds into it. It does not apply on the coastal rivers Catching Chrome fishes separately from the Columbia, like the Rogue or the Nehalem, so what you need depends on which water you end up on that day.`,
      },
      {
        type: 'img',
        src: '/articles/fall-chinook/license-checklist.webp',
        alt: 'Checklist of an Oregon fishing license, a Combined Angling Tag and a Columbia River Basin Endorsement, which applies on the Columbia only',
        width: 1800,
        height: 940,
        graphic: true,
      },
      { type: 'h2', text: 'What to Bring' },
      {
        type: 'p',
        text: `Pack layers and real rain gear rather than a windbreaker, since fall mornings on the water start cold and can turn wet fast. Non-slip footwear matters on a boat deck, and a cooler with ice is worth bringing if you are hoping to take fish home. Your fishing license is the one thing you cannot fish without, so double check it is current before you leave the house.`,
      },
      { type: 'h2', text: 'Booking a Fall Chinook Trip' },
      {
        type: 'p',
        text: `A full day runs $250 per person, and a half day is $150 per person. A $50 per person deposit holds your date, with the balance due the day of the trip. Since September books up first and the best water shifts with the year's run, the anglers who call ahead of the season tend to get first pick of both. [Check availability for a fall Chinook trip](/fall-chinook) or look over [full pricing for every trip Catching Chrome runs](/pricing) before you plan around a specific weekend, since Captain Ryan will give you the clearest read on what is actually running and where.`,
      },
      {
        type: 'p',
        text: `Fall Chinook is the trip that built Catching Chrome's name, and it is worth planning for rather than squeezing in last minute. Book early, stay flexible on the river, and go find out why this is the one anglers circle on the calendar every year.`,
      },
      { type: 'cta', label: 'Book a fall Chinook trip', href: '/contact' },
    ],
  },
  {
    slug: 'what-to-bring-guided-fishing-trip-oregon',
    seoTitle: 'Guided Fishing Trip Packing List for Oregon | Catching Chrome',
    metaDescription: 'What to bring on a guided fishing trip in Oregon: layers, footwear, food and paperwork, plus everything Catching Chrome already provides.',
    title: 'What to Bring on a Guided Fishing Trip in Oregon: A Practical Checklist',
    excerpt:
      'Wondering what to bring on a guided fishing trip in Oregon? Use this checklist for layers, footwear, food and paperwork, plus what Catching Chrome already provides.',
    category: 'Trip Prep',
    date: '2026-11-17',
    readMins: 4,
    image: '/articles/what-to-bring-guided-fishing-trip-oregon/cover.webp',
    imageAlt:
      'Illustration of a guide boat on a calm Oregon river at sunrise, with pine trees, autumn color and mountains in the background',
    body: [
      {
        type: 'p',
        text: `Oregon mornings on the water can be cool and damp, even when the afternoon forecast looks sunny. The good news is that you do not need to bring a full fishing setup. Catching Chrome supplies the rods, reels, tackle, bait, and safety gear. Pack the personal essentials that keep you comfortable and ready for the day.`,
      },
      {
        type: 'p',
        text: `Here is what to bring on a guided fishing trip in Oregon, plus what your guide provides and what to confirm before leaving home.`,
      },
      { type: 'h2', text: 'What Catching Chrome Provides' },
      {
        type: 'p',
        text: `Catching Chrome provides rods, reels, tackle, bait, and safety gear. Your catch is cleaned and bagged after the trip, so leave fish-processing tools at home.`,
      },
      {
        type: 'p',
        text: `Want to bring a favorite rod? Check with Captain Ryan first. The right setup depends on the fishery and the boat.`,
      },
      { type: 'h2', text: 'What to Bring on a Guided Fishing Trip in Oregon' },
      {
        type: 'p',
        text: `Use this checklist as a starting point. Your exact setup depends on the weather, location, and target species.`,
      },
      {
        type: 'ul',
        items: [
          `Fishing license and required tags. Every angler needs the correct Oregon fishing license for the water being fished, plus any tags or endorsements that apply to the trip. What applies depends on the water, the species, and your age, so ask Captain Ryan and check ODFW before you buy.`,
          `Comfortable layers. Start with a base layer, add a warm midlayer such as fleece, and bring an outer layer that blocks wind. Layers are easier to adjust than one heavy coat, especially when temperatures change through the day.`,
          `Rain protection. Bring a waterproof jacket even when the forecast looks promising. Waterproof pants can be useful during colder, wetter trips. A damp morning can feel much colder when you are sitting in a moving boat.`,
          `Warm accessories. A beanie or other warm hat, gloves, and an extra pair of socks take up little space and can make a cold trip more comfortable.`,
          `Non-slip, closed-toe footwear. Boat decks, docks, and launch ramps can be wet. Choose shoes or boots with dependable traction. Leave flip-flops and smooth-soled shoes at home.`,
          `Sun protection. Pack polarized sunglasses, a brimmed hat, sunscreen, and lip balm. Sunglasses help reduce glare on the water, while sunscreen protects exposed skin even on cool or cloudy days.`,
          `Food and water. Bring enough drinking water and easy-to-eat food for the length of your outing. Sandwiches, fruit, trail mix, and granola bars are simple options that travel well.`,
          `Personal essentials. Carry any medication you may need, a charged phone, and a small dry bag for your keys, wallet, and other valuables. Keep loose items secured rather than leaving them where they can slide around.`,
        ],
      },
      {
        type: 'img',
        src: '/articles/what-to-bring-guided-fishing-trip-oregon/pack-checklist.webp',
        alt: 'Packing checklist: you bring a fishing license and tags, layers and a rain jacket, non-slip closed-toe shoes, sun protection, and food, water and a cooler. Catching Chrome provides rods and reels, tackle and bait, safety gear, and cleaning and bagging of your catch',
        width: 1800,
        height: 940,
        graphic: true,
      },
      { type: 'h2', text: 'Dress for the River and the Forecast' },
      {
        type: 'p',
        text: `Conditions vary by waterway and season. A winter steelhead trip on a coastal tributary may call for warm, waterproof layers, while a warm-weather shad outing may require lighter clothing and extra sun protection. Check the forecast for your actual meeting location.`,
      },
      {
        type: 'p',
        text: `Avoid relying on cotton as your only warm layer, because it can stay damp when wet. Wool and synthetic fabrics are often more practical base or midlayers. Pack an extra warm layer, even if you leave it in the vehicle.`,
      },
      {
        type: 'p',
        text: `Catching Chrome offers trips for salmon, steelhead, sturgeon, and American shad, as well as Dungeness crab outings. Availability varies, so confirm your target fishery with the guide before planning around a particular season.`,
      },
      { type: 'h2', text: 'Bring a Cooler for the Ride Home' },
      {
        type: 'p',
        text: `Bring a cooler with ice if you plan to take your catch home. Catching Chrome cleans and bags the fish, but you will need to keep it cold during the drive. Ask Captain Ryan where to leave the cooler, and do not assume there is room for a large one aboard.`,
      },
      { type: 'h2', text: 'First Fishing Trip or Bringing Children?' },
      {
        type: 'p',
        text: `You do not need fishing experience or your own equipment. Captain Ryan is patient with beginners, and Catching Chrome describes its shad trips as a great fit for kids and first-time anglers. Share children's ages when booking, and pack familiar snacks, water, an extra layer, and a change of clothes.`,
      },
      {
        type: 'p',
        text: `Tell the guide in advance about mobility needs or other considerations. Anyone concerned about motion sickness should plan ahead and ask a healthcare professional about suitable options.`,
      },
      { type: 'h2', text: 'Confirm These Details Before Launch Day' },
      {
        type: 'p',
        text: `Before launch day, confirm the meeting point, arrival time, trip length, target fishery, and weather. Ask which license, tags, and endorsements each person needs, and whether Captain Ryan recommends anything extra. Keep your license accessible, charge your phone, and mention any special requirements in your group.`,
      },
      { type: 'h2', text: 'Pack the Essentials and Leave the Fishing Gear to Your Guide' },
      {
        type: 'p',
        text: `Bring your license, weather-ready layers, rain protection, grippy footwear, food, water, sun protection, and personal essentials. Leave the rods, reels, tackle, bait, and safety gear to Catching Chrome.`,
      },
      {
        type: 'p',
        text: `Planning a salmon, steelhead, sturgeon, or shad trip? Call Captain Ryan at (503) 936-9090 or use the [contact page](/contact) to confirm dates and what to pack. See [pricing](/pricing) for every trip, and the [fall Chinook guide](/articles/oregon-fall-chinook-salmon-fishing-guide) for what a day on the Columbia looks like. Sort out the details before launch day, then step aboard ready for the water.`,
      },
      { type: 'cta', label: 'Book a guided fishing trip', href: '/contact' },
    ],
  },
  {
    slug: 'dungeness-crab-charter-good-for-kids',
    seoTitle: 'Oregon Crab Charter With Kids: Is It a Good Fit?',
    metaDescription: 'Is an Oregon Dungeness crab charter good for kids? How a family crabbing trip with Catching Chrome works and what to sort out before you go.',
    title: 'Is an Oregon Dungeness Crab Fishing Charter Good for Kids?',
    excerpt:
      'Thinking about a family trip? Here is what an Oregon Dungeness crab fishing charter with Catching Chrome involves, how it works with kids, and what to sort out before you go.',
    category: 'Crabbing',
    date: '2026-11-17',
    readMins: 4,
    image: '/articles/dungeness-crab-charter-good-for-kids/cover.webp',
    imageAlt:
      'Illustration of a crab boat on calm water at dusk with a crab pot hanging from its davit, next to an orange Dungeness crab emblem',
    body: [
      {
        type: 'p',
        text: `An Oregon Dungeness crab fishing charter might be the easiest yes in family fishing. There is no quiet waiting for a bite and no delicate casting to get right, just pots coming up heavy and everyone finding out what is inside. Here is what a day with Catching Chrome Guide Service looks like, and whether it works for younger kids.`,
      },
      { type: 'h2', text: 'What an Oregon Dungeness Crab Fishing Charter Involves' },
      {
        type: 'p',
        text: `Catching Chrome crab trips start from $150 per person, with a $50 per person deposit to hold your date. Pots, bait, rods, reels, tackle and gloves are included, along with safety gear and a licensed, insured captain. Your catch is cleaned and bagged before you head home, and Captain Ryan coaches everyone on board, so nobody needs to have crabbed before.`,
      },
      { type: 'h2', text: 'Is It Good for Kids?' },
      {
        type: 'p',
        text: `Catching Chrome lists its crab trips as best for families and groups. Setting and pulling pots is a job the whole boat shares, so nobody sits watching, and that keeps kids engaged in a way slow-bite salmon or steelhead fishing does not always manage.`,
      },
      {
        type: 'p',
        text: `When you book, share the ages of everyone coming along so the day can be planned around them. It is worth answering honestly rather than rounding up.`,
      },
      {
        type: 'img',
        src: '/articles/dungeness-crab-charter-good-for-kids/crab-day.webp',
        alt: 'How a crab day works: pots go down, they soak, everyone pulls them up, then the guide helps sort and measure. Under 12 need no shellfish license, ages 12 to 17 use a youth license that includes shellfish, and adults buy a shellfish license from ODFW',
        width: 1800,
        height: 940,
        graphic: true,
      },
      { type: 'h2', text: 'What You Need Before You Go' },
      {
        type: 'p',
        text: `Crabbing needs an [Oregon shellfish license](https://myodfw.com/fishing/licensing-info), not an angling license. Anyone 12 or older needs one, and kids under 12 do not. Anglers ages 12 to 17 can use a youth license, which includes shellfish. Check ODFW for current prices before you buy.`,
      },
      {
        type: 'p',
        text: `Beyond the license, bring a cooler for the ride home, warm layers, a waterproof outer layer and non-slip footwear, since boat decks get wet fast. Our [what to bring checklist](/articles/what-to-bring-guided-fishing-trip-oregon) covers the rest.`,
      },
      { type: 'h2', text: "When Oregon's Crab Season Runs" },
      {
        type: 'p',
        text: `Crab rules and closures change during the year, so do not plan around the calendar alone. Call to confirm dates before booking. For the current season status, see [Oregon Dungeness Crab Season: What's Open Right Now](/articles/oregon-dungeness-crab-season).`,
      },
      { type: 'h2', text: 'Booking a Family Crab Trip with Catching Chrome' },
      {
        type: 'p',
        text: `Call (503) 936-9090 to check open crabbing dates, and share the ages of everyone joining so Captain Ryan can plan the day around your group. Read the [Dungeness crab trip page](/dungeness-crab) for the full rundown, or check [pricing for every trip](/pricing) if you are deciding between crab and something else.`,
      },
      { type: 'cta', label: 'Book a guided crab trip', href: '/contact' },
    ],
  },
  {
    slug: 'fishing-guide-near-me-oregon',
    title: 'Searching for a Fishing Guide Near Portland, Oregon? Your Next Adventure Starts Here',
    seoTitle: 'Fishing Guide Near Portland, Oregon',
    excerpt:
      'Searching for a fishing guide near Portland, Oregon? Explore salmon, steelhead, sturgeon, shad and Dungeness crab trips with Catching Chrome.',
    category: 'Trip Prep',
    date: '2026-11-18',
    readMins: 5,
    image: '/articles/fishing-guide-near-me-oregon/cover.webp',
    imageAlt:
      'Illustration of a guide boat on a calm Oregon river at sunrise with mountains and autumn trees, and a Portland area map pin',
    body: [
      {
        type: 'p',
        text: `Before sunrise the river is quiet and the first light reflects off the water. Your gear is ready, the boat is waiting, and the day's fishing is about to begin. A good trip takes local knowledge: an understanding of the seasonal runs and which waters are worth exploring.`,
      },
      {
        type: 'p',
        text: `For anglers in Portland and nearby Oregon communities, Catching Chrome Guide Service offers guided fishing trips across well-known Pacific Northwest waterways. Based in Gladstone, Oregon, Captain Ryan brings more than 40 years of fishing experience to every trip. Whether you want to chase salmon, try sturgeon or steelhead for the first time, you do not need to be an expert to get started.`,
      },
      { type: 'h2', text: 'Where Can You Fish Near Portland?' },
      {
        type: 'p',
        text: `Catching Chrome guides trips on the Columbia, Willamette and Deschutes rivers, as well as Oregon's coastal tributaries. Each offers a different experience.`,
      },
      {
        type: 'ul',
        items: [
          `Columbia River: known for salmon, including Chinook, and sturgeon. It suits anglers who want a powerful fish.`,
          `Willamette River: a Portland-area river with seasonal fishing, including salmon.`,
          `Deschutes River: a different river experience beyond the larger Columbia and Willamette systems. Ask Captain Ryan whether it suits your dates and target species.`,
          `Oregon coastal tributaries: popular for winter steelhead.`,
        ],
      },
      {
        type: 'p',
        text: `Not sure where to go? A local guide can help you pick a destination for your preferred season and catch.`,
      },
      { type: 'h2', text: 'What Can You Catch? A Seasonal Fishing Guide' },
      {
        type: 'p',
        text: `Spring and fall Chinook offer seasonal salmon fishing. Winter steelhead are known for hard-running fish, while sturgeon are a different kind of challenge. American shad bring light-tackle action, and Dungeness crab trips offer a coastal day beyond rod and reel. These are Catching Chrome's general trip windows, not guaranteed fishing or retention openings.`,
      },
      {
        type: 'img',
        src: '/articles/fishing-guide-near-me-oregon/seasons.webp',
        alt: 'Catching Chrome general trip windows by month: winter steelhead December to April, spring Chinook mid March to mid June, sturgeon May to July, American shad mid May to mid June, fall Chinook August to October, and Dungeness crab by availability',
        width: 1800,
        height: 940,
        graphic: true,
      },
      {
        type: 'p',
        text: `Actual opportunities depend on the river, location, regulations, weather and conditions, so check the trip pages for [fall Chinook](/fall-chinook), [winter steelhead](/winter-steelhead), [sturgeon](/sturgeon), [spring Chinook](/spring-chinook), [American shad](/american-shad) and [Dungeness crab](/dungeness-crab), and confirm with Captain Ryan before your trip.`,
      },
      { type: 'h2', text: "Never Been Fishing Before? You're Still Welcome" },
      {
        type: 'p',
        text: `You do not need years of experience. Whether you are a seasoned angler, a first-timer or planning a family outing, a guide can help you get comfortable. Captain Ryan has more than 40 years of fishing experience and is a USCG-licensed captain trained in first aid and CPR. He can help you understand the equipment and learn the basics on the trip.`,
      },
      { type: 'h2', text: "What's Included, and What Should You Bring?" },
      {
        type: 'p',
        text: `Catching Chrome provides rods, reels, tackle and bait, along with cleaning and bagging of your catch. Bring:`,
      },
      {
        type: 'ul',
        items: [
          `Your required Oregon fishing license and any tags that apply.`,
          `Comfortable, weather-appropriate clothing.`,
          `Food, snacks and drinks.`,
        ],
      },
      {
        type: 'p',
        text: `Confirm licensing and extra recommendations with Captain Ryan before departure. Our [what to bring checklist](/articles/what-to-bring-guided-fishing-trip-oregon) covers the rest.`,
      },
      { type: 'h2', text: 'How Much Does a Guided Fishing Trip Cost?' },
      {
        type: 'ul',
        items: [
          `Salmon, half day: $150 per person`,
          `Salmon, full day: $250 per person`,
          `Steelhead: $250 per person`,
          `Sturgeon: $250 per person`,
          `Dungeness crab: from $150 per person`,
          `American shad: call for pricing`,
        ],
      },
      {
        type: 'p',
        text: `A $50 per person deposit secures your booking, with the balance due on the day of the trip. Cancel 14 or more days in advance for a full refund or to reschedule. Within 14 days the deposit is forfeited. If the captain cancels for weather, river safety or unforeseen events, you receive a full refund or a reschedule. Check the latest rates on the [pricing page](/pricing) before booking.`,
      },
      { type: 'h2', text: 'Why Choose a Local Fishing Guide?' },
      {
        type: 'p',
        text: `Fishing alone can be rewarding, but unfamiliar water means planning around seasons, locations, gear and river conditions. With Catching Chrome you get Captain Ryan's decades of experience, the gear and bait handled, and help choosing a destination and target species. Trips suit beginners and experienced anglers alike.`,
      },
      { type: 'h2', text: 'Ready to Plan Your Oregon Fishing Trip?' },
      {
        type: 'p',
        text: `Before you get in touch, think about what you would like to catch, your preferred dates and your group size. Tell Captain Ryan if anyone is new to fishing so you can talk through suitable trips and destinations. Weather and river safety come first, and the captain decides whether conditions suit the planned trip.`,
      },
      {
        type: 'p',
        text: `Call Captain Ryan at (503) 936-9090 or use the [contact form](/contact). You can also browse every trip on the [excursions page](/excursions).`,
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Where is Catching Chrome based?',
            a: 'Catching Chrome Guide Service is based in Gladstone, Oregon, and guides trips on the Columbia, Willamette and Deschutes rivers and Oregon coastal tributaries.',
          },
          {
            q: 'Do I need fishing experience for a guided trip?',
            a: 'No. Captain Ryan has more than 40 years of fishing experience and can help beginners learn the equipment and basics during the trip.',
          },
          {
            q: 'What does a guided trip include?',
            a: 'Rods, reels, tackle, bait and safety gear, plus cleaning and bagging of your catch. Bring your Oregon fishing license and tags, weather-appropriate clothing, and food and drinks.',
          },
        ],
      },
      { type: 'cta', label: 'Explore guided fishing trips', href: '/excursions' },
    ],
  },
  {
    slug: 'spring-vs-fall-chinook-oregon',
    title: 'Spring vs. Fall Chinook: Which Oregon Salmon Trip to Book',
    seoTitle: 'Spring vs Fall Chinook in Oregon: Which to Book',
    excerpt:
      'Deciding between an Oregon spring Chinook and fall Chinook trip? Here is how the runs, rivers and fishing really differ, so you can book the right one.',
    category: 'Salmon',
    date: '2026-11-19',
    readMins: 6,
    image: '/articles/spring-vs-fall-chinook-oregon/cover.webp',
    imageAlt:
      'Catching Chrome Guide Service hero graphic headed Spring vs Fall Chinook, showing Captain Ryan holding a bright chrome Chinook salmon on his boat on an Oregon river',
    body: [
      {
        type: 'p',
        text: `Picking between a spring Chinook and a fall Chinook trip in Oregon usually comes down to one question: do you want the better-eating fish or the bigger fight? Both trips run through Catching Chrome Guide Service, both cost the same, and both put you on real Chinook salmon. What changes is the season, the rivers, and what kind of day you are signing up for.`,
      },
      {
        type: 'p',
        text: `Here is how the two trips actually compare, so you can book the one that matches what you are after instead of guessing.`,
      },
      { type: 'h2', text: 'When Each Run Actually Happens' },
      {
        type: 'p',
        text: `Catching Chrome runs spring Chinook trips from mid March through mid June, with April and May as the peak weeks. Fall Chinook trips run August through October, with the strongest fishing from late August through October and September dates booking up first. Run size and peak timing shift from year to year with water temperature and flow, so call Captain Ryan for a current read before you lock in a date.`,
      },
      {
        type: 'img',
        src: '/articles/spring-vs-fall-chinook-oregon/season-calendar.webp',
        alt: 'Calendar chart comparing Oregon spring Chinook trips from mid March to mid June with fall Chinook trips from August to October, peak weeks marked',
        width: 1504,
        height: 812,
        graphic: true,
      },
      { type: 'h2', text: 'Where Each Trip Is Fished' },
      {
        type: 'p',
        text: `Spring Chinook trips fish the inland valley rivers: the Willamette, Clackamas, Sandy, McKenzie and Rogue. Captain Ryan picks whichever river is timing best against your dates rather than fishing the same water every trip.`,
      },
      {
        type: 'p',
        text: `Fall Chinook opens up more water. It is a Columbia River trip plus several coastal rivers, including the Rogue, Umpqua, Wilson, Trask, Nestucca and Nehalem, so a fall trip has more flexibility on where it can run. That extra water, on top of the longer three month season, is part of why fall has more open dates than spring.`,
      },
      {
        type: 'img',
        src: '/articles/spring-vs-fall-chinook-oregon/rivers-map.webp',
        alt: 'Schematic map of Oregon showing spring Chinook on the inland valley rivers and fall Chinook on the Columbia and coastal rivers, with the Rogue fished on both',
        width: 1316,
        height: 901,
        graphic: true,
      },
      { type: 'h2', text: 'Spring Chinook vs Fall Chinook: Fight, Size and Flavor' },
      {
        type: 'p',
        text: `Fall Chinook are the biggest Chinook you will hook all year. [NOAA Fisheries](https://www.fisheries.noaa.gov/species/chinook-salmon) notes that Chinook are the largest Pacific salmon species, which is why they are nicknamed king salmon, and the fall run brings the heaviest, hardest-fighting fish Captain Ryan targets all season.`,
      },
      {
        type: 'p',
        text: `Spring Chinook are a different kind of prize. They enter fresh water early and hold for months before spawning, carrying fat reserves that fall-run fish do not carry to the same degree. Jimmy Watts, a Columbia River recreational fishery biologist for ODFW, told [MyODFW](https://myodfw.com/articles/columbia-spring-chinook-game) that these fish are highly prized for the table because of those fat reserves, which is why spring Chinook has a reputation as the best-eating salmon in the state.`,
      },
      {
        type: 'p',
        text: `That quality comes at a cost. Spring Chinook are generally harder to catch than fall fish. There are fewer of them in the river at any given time and they tend to be more selective, so days can be slower and an experienced guide matters more.`,
      },
      {
        type: 'img',
        src: '/articles/spring-vs-fall-chinook-oregon/flavor-or-fight.webp',
        alt: 'Side by side comparison of spring Chinook as the best eating salmon and fall Chinook as the biggest fish of the year, with season and river details',
        width: 1400,
        height: 852,
        graphic: true,
      },
      { type: 'h2', text: 'Price, Gear and Licenses Stay the Same' },
      {
        type: 'p',
        text: `Both trips cost the same: $250 per person for a full day and $150 per person for a half day, with a $50 per person deposit to hold the date and the balance due on the day. Technique shifts with the water: trolling and anchor fishing on the inland rivers in spring, and trolling, back-bouncing or anchor fishing on the Columbia and coastal rivers in fall, depending on the river and tide. Either way, your catch is cleaned, filleted and bagged before you head home.`,
      },
      {
        type: 'p',
        text: `Every angler needs a valid [Oregon fishing license](https://myodfw.com/articles/how-buy-fishing-license). Depending on where you fish and whether you keep a salmon, ODFW may also require a [Columbia River Basin Endorsement](https://myodfw.com/articles/who-needs-columbia-river-basin-endorsement) and a [Combined Angling Tag](https://myodfw.com/combined-angling-tag-instructions-and-location-codes). Rules change from year to year, so check ODFW or ask Captain Ryan before your trip.`,
      },
      {
        type: 'p',
        text: `Gear is the same on both trips too. Rods, reels, tackle, bait and safety gear are all provided, so you only need to show up ready to fish. Catching Chrome runs a 22-foot River Wild sled that seats up to four anglers and an 18-foot Clackacraft drift boat with walk-around seating for three, and Captain Ryan chooses whichever one fits the river you book.`,
      },
      {
        type: 'img',
        src: '/articles/spring-vs-fall-chinook-oregon/same-either-way.webp',
        alt: 'What is included on both Chinook trips: rods, reels, tackle and bait, safety gear, catch cleaning, and the 22 foot sled and 18 foot drift boat',
        width: 1800,
        height: 944,
        graphic: true,
      },
      {
        type: 'quote',
        text: `One of the best guides in Oregon just so happens to be one of my very good friends. (keep_upwithJen, five stars)`,
      },
      { type: 'h2', text: 'Which Trip Should You Book?' },
      {
        type: 'ul',
        items: [
          `Book spring Chinook if you want the best-eating salmon in the state and do not mind a slower, more technical day for it.`,
          `Book fall Chinook if you want the biggest fish of the year, more open dates and more rivers to choose from.`,
          `New to Chinook? Fall is usually the easier trip to plan around a first try.`,
        ],
      },
      {
        type: 'p',
        text: `Call Captain Ryan at (503) 936-9090 to check open dates for either run. Read the full rundown on the [spring Chinook page](/spring-chinook) or the [fall Chinook page](/fall-chinook), or see [pricing for every trip](/pricing) if you are still deciding between salmon and something else.`,
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Is spring Chinook harder to catch than fall Chinook?',
            a: 'Generally yes. Fewer, more selective fish make for slower days, which is part of why an experienced guide matters more on a spring trip.',
          },
          {
            q: 'Why do people say spring Chinook tastes better?',
            a: 'They hold in fresh water for months before spawning and carry fat reserves that fall-run fish do not carry to the same degree, which is what gives the meat its reputation.',
          },
          {
            q: 'Does a fall Chinook trip cost more than a spring trip?',
            a: 'No. Both run the same rates: $250 per person for a full day, $150 for a half day, and a $50 per person deposit.',
          },
          {
            q: 'Which trip should I book if I have never fished for Chinook before?',
            a: 'Fall gives you more open dates and more rivers, plus the biggest fish of the year, which makes it the easier trip to plan around a first try. Spring is worth booking once you want the better table fish and do not mind a slower day.',
          },
        ],
      },
      { type: 'cta', label: 'Book a Chinook trip with Ryan', href: '/contact' },
    ],
  },
  {
    slug: 'oregon-washington-fishing-license-columbia-river',
    title: 'Oregon or Washington License for Columbia River Fishing?',
    excerpt:
      'Fishing the Columbia between Oregon and Washington? Here is the real license rule for guests on a guided fishing trip, straight from state regulations.',
    category: 'Trip Prep',
    date: '2026-12-03',
    readMins: 5,
    image: '/articles/oregon-washington-fishing-license-columbia-river/cover.webp',
    imageAlt:
      'Catching Chrome Guide Service cover graphic asking Oregon or Washington license, with a sunrise photo of guide boats on the Columbia River',
    body: [
      {
        type: 'p',
        text: `Booking a Columbia River trip usually brings up one practical question before bait ever gets wet: which state's fishing license do you actually need, Oregon, Washington, or both? The river forms the state line for a little over 300 miles, and the rule is not quite as simple as picking whichever side you launched from.`,
      },
      {
        type: 'p',
        text: `Here is the real Oregon Washington fishing license Columbia River rule, straight from each state's own fish and wildlife agency, and what it means before a trip with Catching Chrome Guide Service.`,
      },
      { type: 'h2', text: 'One License Usually Covers the Boat' },
      {
        type: 'p',
        text: `Oregon and Washington have run a reciprocity agreement for the Columbia River's shared water for decades. [Washington's own regulators put the baseline simply](https://wdfw.wa.gov/node/119968): a valid Washington or Oregon fishing license covers an angler on the river's shared waters, while a Washington-specific license is required for fisheries above the Washington-Oregon border and on Washington's portion of the Snake River and its tributaries.`,
      },
      {
        type: 'p',
        text: `Oregon's version of the rule works the same direction. [Its own reciprocity rule](https://secure.sos.state.or.us/oard/view.action?ruleNumber=635-023-0085) makes a valid Oregon license lawful to take fish from all Columbia River waters where the river forms the state boundary, and separately allows anyone landing fish in Oregon to satisfy the license requirement with either a valid Oregon license or a resident Washington license.`,
      },
      {
        type: 'p',
        text: `The practical result for a guided trip: fishing from a boat on the Columbia's shared water is normally covered by a valid license from either state. That rule stops at the Columbia, though. The fine print also changes with residency and with fishing from the bank instead of the boat, since [Washington's rule requires a Washington license to fish from its shore](https://lawfilesext.leg.wa.gov/Law/WAC/WAC%20220%20%20TITLE/WAC%20220%20-220%20%20CHAPTER/WAC%20220%20-220%20-150.htm).`,
      },
      {
        type: 'img',
        src: '/articles/oregon-washington-fishing-license-columbia-river/reciprocity-boat-vs-shore.webp',
        alt: 'Diagram of Columbia River fishing license reciprocity: the Washington shore needs a Washington license, a boat on the shared water is covered by either state\'s license, and landing fish in Oregon takes an Oregon license or a resident Washington license',
        width: 1456,
        height: 819,
        graphic: true,
      },
      { type: 'h2', text: 'Two States, Two Separate Endorsements' },
      {
        type: 'p',
        text: `A base license covers the water. It does not cover a second requirement tied to the species you are after, and both states currently charge for one.`,
      },
      {
        type: 'p',
        text: `Oregon's Columbia River Basin Endorsement (CRBE). Every Oregon-licensed angler fishing for salmon, steelhead, or sturgeon anywhere in the Columbia River Basin needs this endorsement, whether the trip is catch-and-release or keeping fish. It runs $9.75 a year on top of a license and Combined Angling Tag, and [the legislature extended its current authorization through January 2032](https://myodfw.com/articles/who-needs-columbia-river-basin-endorsement).`,
      },
      {
        type: 'p',
        text: `Washington's Columbia River Salmon and Steelhead Endorsement (CRSSE). Washington dropped this requirement back in 2019, then [House Bill 2003 brought it back starting January 1, 2026](https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/House/2003.sl.pdf), and its current authorization runs through [January 2028](https://lawfilesext.leg.wa.gov/Law/WSR/2026/06/26-06-069.htm). Anglers 15 and older with a Washington license need it to fish for salmon or steelhead on more than 50 rivers, lakes, and other waters across the Columbia and its Washington tributaries. It does not apply to sturgeon, so a Washington-licensed guest booking a sturgeon-only trip can skip it.`,
      },
      {
        type: 'p',
        text: `Most licenses do not include these endorsements automatically. One exception: since January 1, 2026, Washington's all-in-one Fish Washington license includes the CRSSE. It is worth confirming what your license covers before a trip.`,
      },
      {
        type: 'img',
        src: '/articles/oregon-washington-fishing-license-columbia-river/crbe-vs-crsse.webp',
        alt: 'Side by side comparison of Oregon\'s Columbia River Basin Endorsement and Washington\'s Columbia River Salmon and Steelhead Endorsement, showing who needs each, species, waters and dates',
        width: 1456,
        height: 819,
        graphic: true,
      },
      { type: 'h2', text: 'What This Means for a Trip With Catching Chrome' },
      {
        type: 'p',
        text: `Catching Chrome's sturgeon trips run on the Columbia River. Its fall Chinook trips fish the Columbia along with Oregon coastal rivers such as the Rogue, Umpqua, Wilson, Trask, Nestucca, and Nehalem. Its winter steelhead trips run on Oregon coastal tributaries. That split matters, because the shared-water rule only covers the Columbia:`,
      },
      {
        type: 'ul',
        items: [
          `On the Columbia, a license from either state works. For a sturgeon trip or a fall Chinook day on the Columbia, bring whichever valid Oregon or Washington license you already hold.`,
          `On Oregon's coastal rivers, you need an Oregon license. Winter steelhead trips and fall Chinook days on the coastal rivers are Oregon water. Anglers 18 and older need a full Oregon fishing license, anglers 12 to 17 need Oregon's $10 Youth License, and kids 11 and under need a [free Youth Angling License and a Juvenile Combined Angling Tag](https://www.dfw.state.or.us/resources/licenses_regs/youth.asp) for salmon and steelhead.`,
          `Add the endorsement when the trip is on the Columbia. An Oregon-licensed guest needs the CRBE there for salmon, steelhead, or sturgeon. A Washington-licensed guest needs the CRSSE for salmon or steelhead, but not for sturgeon.`,
        ],
      },
      {
        type: 'img',
        src: '/articles/oregon-washington-fishing-license-columbia-river/license-by-trip.webp',
        alt: 'Schematic map of the Columbia River and Oregon coastal rivers beside a table showing which Oregon or Washington fishing license and Columbia River endorsement each Catching Chrome trip needs',
        width: 1456,
        height: 819,
        graphic: true,
      },
      { type: 'h2', text: 'Getting Licensed Before You Book' },
      {
        type: 'p',
        text: `Both states sell their licenses and endorsements online and through licensed dealers, so there is no reason to show up and guess. Oregon anglers can buy a license and the CRBE through [ODFW's online licensing system](https://myodfw.com/articles/how-buy-fishing-license) or an ODFW license vendor, and Washington anglers can do the same through WDFW's licensing site, its mobile app, or a license dealer. If you are not sure where to start, Captain Ryan can point you to the nearest vendor or the online portal and confirm exactly what a specific trip needs when you call to book.`,
      },
      {
        type: 'img',
        src: '/articles/oregon-washington-fishing-license-columbia-river/getting-licensed.webp',
        alt: 'Four steps to getting licensed before a guided Columbia River or Oregon coastal river fishing trip',
        width: 1456,
        height: 819,
        graphic: true,
      },
      {
        type: 'p',
        text: `None of this has to be sorted out alone. Catching Chrome Guide Service books guided [fall Chinook](/fall-chinook), [winter steelhead](/winter-steelhead), and [sturgeon](/sturgeon) trips on the Columbia River and Oregon's coastal rivers, and Captain Ryan can tell you exactly which license and endorsement your trip needs when you reach out. Call or text (503) 936-9090, or send a message through the [contact page](/contact), to lock in a date.`,
      },
      {
        type: 'faq',
        items: [
          {
            q: `Do I need both an Oregon and a Washington license to fish the Columbia?`,
            a: `Not for a boat trip on the Columbia. The two states' reciprocity rule generally lets a valid license from either state cover you on the river's shared water. It does not reach Oregon's coastal rivers, which need an Oregon license, and fishing from the Washington shore needs a Washington license.`,
          },
          {
            q: `What is the Columbia River Basin Endorsement, and do I need it?`,
            a: `It is an Oregon requirement on top of an Oregon license for anyone fishing salmon, steelhead, or sturgeon anywhere in the Columbia River Basin, catch-and-release included. If you are holding an Oregon license for a Catching Chrome trip targeting those species, you need it.`,
          },
          {
            q: `Is Washington's Columbia River endorsement new?`,
            a: `It is new again. Washington dropped the requirement in 2019, and the state legislature brought it back starting January 1, 2026. Anglers 15 and older fishing for salmon or steelhead on the Columbia or many of its Washington tributaries on a Washington license need it once more.`,
          },
          {
            q: `Does the endorsement apply on a sturgeon trip?`,
            a: `Only for Oregon-licensed guests. Washington's endorsement covers salmon and steelhead, not sturgeon. Oregon's Columbia River Basin Endorsement does cover sturgeon, so an Oregon-licensed guest on a sturgeon charter still needs it.`,
          },
        ],
      },
      { type: 'cta', label: 'Book a trip with Ryan', href: '/contact' },
    ],
  },
  {
    slug: 'team-building-fishing-trip-oregon',
    title: 'Team Building Fishing Trip in Oregon: Skip the Escape Room',
    metaDescription:
      'Planning a team building fishing trip in Oregon? Explore guided Columbia River fishing, group planning tips, seasonal options, and how to book with Catching Chrome.',
    excerpt:
      'Planning a team building fishing trip in Oregon? Guided Columbia River fishing, group planning tips, seasonal options, and how to book with Catching Chrome.',
    category: 'Trip Prep',
    date: '2026-12-03',
    readMins: 5,
    image: '/articles/team-building-fishing-trip-oregon/learn-together.webp',
    imageAlt:
      'One team, one shared goal: a group of anglers on a guided fishing boat netting a fish together, with learn together, take turns and help each other',
    body: [
      {
        type: 'p',
        text: `A team building fishing trip in Oregon offers a day outside, a shared activity, and time to connect beyond the usual work setting. With Catching Chrome Guide Service, your group can learn a new skill, work toward a common goal, and enjoy the Columbia River without another meeting agenda.`,
      },
      { type: 'h2', text: 'Why Fishing Can Be a Different Team-Building Experience' },
      {
        type: 'p',
        text: `A fishing boat gives a group a shared activity and a clear focus. People who spend their workdays in different roles can learn alongside one another, take turns, and help with practical tasks.`,
      },
      {
        type: 'p',
        text: `A first-time angler might land a fish while a more experienced teammate helps with the net. Someone else might watch the rods or encourage a colleague who is still learning. The activity creates opportunities for people to contribute in ways that have little to do with their job titles.`,
      },
      {
        type: 'p',
        text: `A fishing trip does not automatically improve teamwork. Its value is in giving colleagues time to interact in a different setting, with a shared experience rather than a work agenda.`,
      },
      {
        type: 'p',
        text: `No one needs to arrive as an expert. Captain Ryan is a U.S. Coast Guard-certified captain with more than 40 years of fishing experience, and he is trained in first aid and CPR. He is described as patient with beginners, an advantage for groups with mixed experience levels.`,
      },
      { type: 'h2', text: 'What Research Says About Time in Nature' },
      {
        type: 'p',
        text: `Research on nature does not prove that a fishing trip will improve team performance, but it offers a reason to make time outdoors part of an offsite.`,
      },
      {
        type: 'p',
        text: `McKinsey's article, [(Extremely) out of office](https://www.mckinsey.com/capabilities/people-and-organization/our-insights/extremely-out-of-office-let-nature-boost-your-teams-creativity-and-performance), discusses psychologists Stephen and Rachel Kaplan's attention-restoration research, which suggests natural settings can help replenish focused attention. It also describes a 2012 University of Utah study: hikers spent three days in nature without technology, and half showed a significant improvement on a creativity and problem-solving task.`,
      },
      {
        type: 'p',
        text: `That was a three-day hiking experience, not a one-day fishing trip. Treat it as a reason to unplug, not a promise about what your team will experience. Agree on a phone-use plan before leaving the dock, while keeping phones available for safety and necessary communication.`,
      },
      { type: 'h2', text: 'What a Guided Team Fishing Day Looks Like' },
      {
        type: 'p',
        text: `Catching Chrome provides rods, reels, tackle, bait, and safety gear. The guide also cleans and bags your catch.`,
      },
      {
        type: 'p',
        text: `Bring a valid fishing license for each angler and any required tags or endorsements, weather-appropriate clothing, food, drinks, and personal essentials.`,
      },
      {
        type: 'p',
        text: `Boat capacity matters. The 22-foot River Wild Sled fishes up to four anglers, while the 18-foot Clackacraft is suited to three. Larger groups may be split across boats, so share your headcount early. If your team includes first-timers or children, mention that when you inquire.`,
      },
      {
        type: 'img',
        src: '/articles/team-building-fishing-trip-oregon/what-the-day-includes.webp',
        alt: 'The River Wild Sled, a 22-foot boat for up to 4 anglers, and the Clackacraft, an 18-foot boat suited to 3 anglers; larger groups may be split across boats',
        width: 1672,
        height: 941,
        graphic: true,
      },
      { type: 'h2', text: 'Choose a Season That Fits Your Team' },
      {
        type: 'p',
        text: `Catching Chrome lists several seasonal options:`,
      },
      {
        type: 'ul',
        items: [
          `American shad (mid-May to mid-June): Light-gear fishing described as beginner-friendly.`,
          `Sturgeon (May to July): A powerful fishery for a more physical challenge.`,
          `Fall Chinook (August to October): See the [fall Chinook guide](/articles/oregon-fall-chinook-salmon-fishing-guide).`,
          `Spring Chinook (mid-March to mid-June): Compare seasons in [Spring vs. Fall Chinook](/articles/spring-vs-fall-chinook-oregon).`,
          `Winter steelhead (December to April): A colder, wetter outing on coastal tributaries.`,
          `Dungeness crab: A hands-on trip involving crab pots.`,
        ],
      },
      {
        type: 'p',
        text: `These are typical windows, not guarantees of an open fishery. Runs, regulations, and river conditions change. Ask Captain Ryan what is available and appropriate for your date. See the [October Columbia River fishing report](/articles/columbia-river-fishing-report-october) for an example.`,
      },
      {
        type: 'img',
        src: '/articles/team-building-fishing-trip-oregon/when-to-plan.webp',
        alt: 'When to plan your Oregon fishing trip: American shad mid-May to mid-June, sturgeon May to July, fall Chinook August to October, spring Chinook mid-March to mid-June, winter steelhead December to April, Dungeness crab availability varies',
        width: 1672,
        height: 941,
        graphic: true,
      },
      { type: 'h2', text: 'How to Plan Your Team Fishing Trip' },
      {
        type: 'ul',
        items: [
          `Choose a date window and confirm the headcount. Share the number of anglers, ages, and experience levels.`,
          `Confirm licenses and regulations. Requirements depend on the water and fishery; check before buying.`,
          `Set phone expectations. Agree on a reasonable plan that allows a break from work notifications while keeping phones accessible for safety.`,
          `Dress for the conditions. Bring layers, polarized sunglasses, a hat, sunscreen, non-slip footwear, and rain gear when needed. Use the [packing checklist](/articles/what-to-bring-guided-fishing-trip-oregon).`,
          `Confirm booking and weather terms. Ask about the deposit, balance due date, and what happens if conditions make the trip unsafe. The captain makes weather and river-safety decisions.`,
        ],
      },
      { type: 'h2', text: 'Plan Your Team\'s Day on the Water' },
      {
        type: 'p',
        text: `If your next team outing could use fresh air, a shared challenge, and a break from the usual routine, a [guided fishing trip](/contact) may be a welcome change.`,
      },
      {
        type: 'p',
        text: `Tell Captain Ryan your preferred dates, group size, and experience levels. Call (503) 936-9090 or [contact Catching Chrome](/commercial). You can also review [trip options](/excursions) and [pricing](/pricing).`,
      },
      {
        type: 'p',
        text: `A good team day needs less agenda and more room for everyone to take part.`,
      },
      {
        type: 'faq',
        items: [
          {
            q: `Does our team need fishing experience?`,
            a: `No. Equipment is provided, and Captain Ryan works with beginners. Share your group's experience levels when you inquire.`,
          },
          {
            q: `How many people can come?`,
            a: `The River Wild Sled fishes up to four anglers and the Clackacraft is suited to three. Larger groups may be split across boats; confirm the arrangement when booking.`,
          },
          {
            q: `Is a catch guaranteed?`,
            a: `No. Fishing conditions and results vary. The guide helps your group fish safely and makes decisions based on conditions, but cannot promise a catch.`,
          },
          {
            q: `What happens if the weather is bad?`,
            a: `The captain makes the call based on weather and river safety. Confirm the current cancellation, rescheduling, and weather policy before booking.`,
          },
        ],
      },
      { type: 'cta', label: 'Plan a team trip with Ryan', href: '/commercial' },
    ],
  },
  {
    slug: 'sea-lion-removal-salmon',
    title: 'Will Removing Sea Lions Save Salmon? What New Research Says',
    seoTitle: 'Sea Lion Removal and Salmon: What New Research Says',
    excerpt:
      'Does sea lion removal help salmon? Explore new research, Columbia River findings, and the debate over predator management and salmon recovery.',
    category: 'Salmon',
    date: '2026-12-08',
    readMins: 5,
    image: '/Gallery/opt/20220926_122726-scaled-full.webp',
    imageAlt:
      'Angler holding a large Chinook salmon aboard a guide boat on a sunny day',
    body: [
      {
        type: 'p',
        text: "A sea lion rises beside a boat with a salmon in its jaws, and the answer can seem obvious: fewer sea lions, more salmon. The science is less simple. New research suggests broad sea lion removal may do little to rebuild ocean salmon populations, while targeted management at certain river bottlenecks has produced different results.",
      },
      {
        type: 'p',
        text: "For anglers, what matters is where predation threatens a run and whether removal improves the conditions fish need to survive.",
      },
      { type: 'h2', text: "What the November 2026 Study Found" },
      {
        type: 'p',
        text: "On November 19, 2026, researchers from NOAA Fisheries and Oregon State University published a [study in Science](https://doi.org/10.1126/science.aeb1122). The team used an ecosystem model of the Northern California Current, off Northern California, Oregon, and Washington, as [NOAA's study summary explains](https://www.fisheries.noaa.gov/feature-story/new-research-finds-culling-seals-sea-lions-ocean-unlikely-benefit-salmon). The model examined how broad reductions in marine mammals and seabirds could affect Chinook and coho salmon.",
      },
      {
        type: 'img',
        src: "/articles/sea-lion-removal-salmon/food-web.webp",
        alt: "Marine food web diagram: sea lions eat juvenile salmon, Pacific hake and jack mackerel, while hake and mackerel also affect young salmon",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: 'p',
        text: "The model found that widespread reductions in seals, sea lions, and seabirds produced small and uncertain net changes in salmon biomass. Predators eat more than salmon. Pinnipeds also consume Pacific hake and jack mackerel, which can compete with or prey on young salmon. Removing those predators can leave more of these fish in the food web, offsetting some expected gains.",
      },
      {
        type: 'p',
        text: "Reducing hake produced a greater potential increase in salmon biomass than reducing pinnipeds. Hake are far more abundant in the modeled ecosystem, so their combined impact can be substantial even though juvenile salmon make up only a small part of their diet. However, increasing hake fishing is not a simple fix: the fishery can catch salmon as bycatch, potentially erasing some benefit.",
      },
      {
        type: 'p',
        text: "This was a model, not a field experiment. Its regional findings do not predict what would happen at every river or salmon run.",
      },
      { type: 'h2', text: "Why River Chokepoints Are Different" },
      {
        type: 'img',
        src: "/articles/sea-lion-removal-salmon/open-ocean-vs-river-chokepoint.webp",
        alt: "Open ocean versus river chokepoint: Chinook salmon are spread out in the ocean but concentrated below a dam, where predation pressure can be higher",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: 'p',
        text: "A dam tailrace differs from the open ocean. At migration bottlenecks, fish gather in predictable places and become easier targets for sea lions.",
      },
      {
        type: 'p',
        text: "The [Washington Department of Fish and Wildlife reports](https://wdfw.wa.gov/species-habitats/at-risk/species-recovery/sea-lion-management) that from October 2020 through December 2025, managers lethally removed 124 California sea lions and 116 Steller sea lions at Bonneville Dam and Willamette Falls. The agency estimates these efforts saved more than 50,000 adult salmonids from predation.",
      },
      {
        type: 'p',
        text: "Willamette Falls shows why location matters. Managers estimated sea lions consumed about 33% of returning adult winter steelhead in 2017. After several years of targeted removals, the estimated predation rate fell below 2% in 2023. These figures describe one vulnerable steelhead population at one site, not the likely result of broad coastal or ocean removal.",
      },
      {
        type: 'img',
        src: "/articles/sea-lion-removal-salmon/columbia-river-example.webp",
        alt: "Columbia River example: 124 California and 116 Steller sea lions removed from October 2020 to December 2025, more than 50,000 adult salmonids estimated saved, and predation on Willamette Falls winter steelhead down from 33% in 2017 to under 2% in 2023",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: 'p',
        text: "[NOAA's Section 120 program](https://www.fisheries.noaa.gov/west-coast/marine-mammal-protection/marine-mammal-protection-act-section-120-pinniped-removal) also focuses on identifiable animals and documented impacts at specific sites, rather than widespread ocean culling.",
      },
      { type: 'h2', text: "Why Congress Is Debating Wider Authority" },
      {
        type: 'p',
        text: "[House Bill 9621](https://www.congress.gov/bill/119th-congress/house-bill/9621/all-info), the Northwest Endangered Salmon Predation Prevention Act of 2026, introduced by Reps. Michael Baumgartner and Emily Randall, would expand federal authority for lethal management of seals and sea lions.",
      },
      {
        type: 'p',
        text: "Supporters, including the Columbia River Inter-Tribal Fish Commission and the Northwest Indian Fisheries Commission, say predation can undermine salmon recovery. They argue state and tribal managers need practical tools to protect fish central to treaty rights, ecosystems, and regional fisheries.",
      },
      {
        type: 'p',
        text: "Critics say evidence from upstream hotspots does not automatically justify wider removal. [Rep. Jared Huffman questioned whether science supports expansion beyond those locations](https://www.seafoodsource.com/news/us-house-committee-advances-bill-expanding-culling-of-salmon-eating-seals-and-sea-lions), while [Rep. Val Hoyle raised concerns about consultation with Oregon tribes](https://www.spokesman.com/stories/2026/jul/23/congress-weighs-killing-more-seals-sea-lions-to-sa/). In September 2026, the [House Natural Resources Committee amended the bill](https://www.seafoodsource.com/news/us-house-committee-advances-bill-expanding-culling-of-salmon-eating-seals-and-sea-lions) to limit lethal-management provisions to freshwater and direct NOAA Fisheries to study sea lion predation along the Oregon coast. As of December 4, 2026, it had advanced out of committee but had not become law.",
      },
      { type: 'h2', text: "What Anglers Should Take From the Debate" },
      {
        type: 'p',
        text: "When someone says sea lion removal will save salmon, ask:",
      },
      {
        type: 'ul',
        items: [
          "Where is predation happening? Fish concentrated below a dam face different risks from salmon spread across the ocean.",
          "Which fish are affected? Adult steelhead at one falls are not the same as juvenile Chinook offshore.",
          "What else limits recovery? Dams, degraded habitat, fishing impacts, changing ocean conditions, and food-web shifts all influence survival.",
        ],
      },
      {
        type: 'p',
        text: "Anglers can recognize the harm predators may cause at a bottleneck without assuming every sea lion is a major obstacle to salmon recovery. Effective management starts with evidence about a specific place, population, and impact.",
      },
      {
        type: 'img',
        src: "/articles/sea-lion-removal-salmon/three-questions.webp",
        alt: "Three questions to ask before removing predators: where, which species, and what else is changing",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "Fish Oregon With Local Knowledge" },
      {
        type: 'p',
        text: "Salmon recovery has no single fix. Understanding where fish are vulnerable and what affects a run gives anglers a clearer view of the resource.",
      },
      {
        type: 'p',
        text: "Catching Chrome Guide Service offers guided Oregon trips for [spring Chinook](/spring-chinook) and [fall Chinook](/fall-chinook). Ask about dates and current conditions at (503) 936-9090 or through the [Catching Chrome contact page](/contact).",
      },
      {
        type: 'faq',
        items: [
          {
            q: "Can anglers shoot a sea lion that takes a fish?",
            a: "No. The Marine Mammal Protection Act generally prohibits the public from hunting, killing, capturing, or harassing sea lions. Lethal removals require specific legal authorization and qualified managers.",
          },
          {
            q: "Does the new study say sea lion removal never works?",
            a: "No. It questions widespread removal in the marine ecosystem it modeled. The authors do not rule out targeted action at bottlenecks where predation is documented and fish are especially vulnerable.",
          },
          {
            q: "Does reducing hake offer a better solution?",
            a: "The model found greater potential salmon gains from reducing hake than from reducing pinnipeds. But expanded hake fishing could increase salmon bycatch, so the finding is not a recommendation to catch more hake.",
          },
        ],
      },
      { type: 'cta', label: 'Ask Ryan about dates', href: '/contact' },
    ],
  },
  {
    slug: 'salmon-fishing-mistakes',
    title: "The Fish That Got Away: Five Salmon Fishing Mistakes I've Made, Too",
    seoTitle: 'Five Salmon Fishing Mistakes to Avoid | Catching Chrome',
    excerpt:
      'Learn five common salmon fishing mistakes from an Oregon guide with 40+ years of experience, plus practical tips for landing your next Chinook.',
    category: 'Salmon',
    date: '2026-12-09',
    readMins: 5,
    image: '/Gallery/opt/20240818_102642-scaled-full.webp',
    imageAlt:
      'Angler holding a bright Chinook salmon aboard a Catching Chrome guide boat on the river',
    body: [
      {
        type: 'p',
        text: "After more than 40 years fishing Oregon's rivers, I've learned that losing a salmon can teach you as much as landing one. A big Chinook can expose a small mistake in seconds: too much pressure, a loose line, a rushed landing, or unchecked gear.",
      },
      {
        type: 'p',
        text: "Most salmon fishing mistakes happen when excitement takes over. Here are five lessons from the water and how to avoid making the same mistakes.",
      },
      { type: 'h2', text: "1. Fighting the Fish Instead of Playing It" },
      {
        type: 'p',
        text: "When a big Chinook hits, the instinct is to pull hard and bring it toward the boat. I've made that mistake. But a salmon battling strong current puts serious pressure on your line, knot, and hook. Pull too aggressively, and a solid hookup can become a break-off.",
      },
      {
        type: 'img',
        src: "/articles/salmon-fishing-mistakes/control-the-fight.webp",
        alt: "Control the fight, do not fight the fish: too much rod pressure on a Chinook versus a steady rod bend with a smooth drag",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: 'p',
        text: "Focus on control, not a tug-of-war. Keep a bend in the rod and let the drag release line during a strong run. Reel when the fish pauses; don't tighten the drag just to stop it. The right pressure depends on your setup, the fish, and the current.",
      },
      {
        type: 'p',
        text: "Follow your guide's instructions rather than adjusting by guesswork. The Utah Division of Wildlife Resources shares helpful [advice on fighting a fish](https://wildlife.utah.gov/blog/2023/09/07/learn-to-fish-casting-line-and-catching-fish).",
      },
      { type: 'h2', text: "2. Letting the Line Go Slack" },
      {
        type: 'p',
        text: "A salmon doesn't always swim away from the boat. Sometimes it turns and charges toward you. If you don't reel quickly enough, the line loses tension, the rod goes soft, and the hook can come loose.",
      },
      {
        type: 'p',
        text: "Stay connected. When the fish swims toward you, reel fast enough to keep the line tight and the rod loaded. When it runs away, let the drag work instead of reeling against it.",
      },
      {
        type: 'img',
        src: "/articles/salmon-fishing-mistakes/line-tension.webp",
        alt: "Why line tension matters: a slack line can loosen the hook, so reel quickly to keep the line tight as the salmon swims toward the boat",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: 'p',
        text: "Keeping up with a fast salmon takes practice. Your guide can tell you when to reel, give it room, or change your rod angle. Ask when you're unsure rather than guessing mid-fight.",
      },
      { type: 'h2', text: "3. Losing the Fish at the Boat" },
      {
        type: 'img',
        src: "/articles/salmon-fishing-mistakes/landing-a-chinook.webp",
        alt: "Landing a Chinook salmon in three steps from one boat: stay patient, guide the fish without lifting, then net the fish",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: 'p',
        text: "Getting a salmon close to the boat doesn't mean the fight is over. A fish that looks tired may make another run when it sees the boat or net. Anglers sometimes panic, lift the rod sharply, rush the landing, or try to swing a heavy fish aboard.",
      },
      {
        type: 'p',
        text: "Expect one more run. Keep steady pressure and guide the salmon toward the net instead of lifting it with your rod. On a guided trip, let your guide handle the net and call the final move. Your job is to maintain tension until the fish is safely in the mesh.",
      },
      {
        type: 'p',
        text: "Avoid pointing the rod directly at the fish or lifting it so high that you lose control. Stay patient right to the landing.",
      },
      { type: 'h2', text: "4. Leaving Before the Tide Changes" },
      {
        type: 'p',
        text: "After a long stretch without a bite, it's tempting to assume the fish aren't there and call it a day. But on tide-affected stretches of the lower Columbia River, leaving too early can mean missing a better opportunity.",
      },
      {
        type: 'p',
        text: "Tides influence current, bait movement, and where salmon hold. The Oregon Department of Fish and Wildlife explains this in its [10 tips for Buoy 10 fishing](https://myodfw.com/articles/10-tips-buoy-10-fishing). Incoming tides can bring cooler ocean water and baitfish, while the first hour after high slack tide can be productive as the current begins to ebb.",
      },
      {
        type: 'p',
        text: "These are patterns, not guarantees. Conditions vary by location and weather. A tide chart helps, but it doesn't tell the whole story. I watch the current and adjust my approach rather than judging the day by one slow stretch.",
      },
      {
        type: 'p',
        text: "Sometimes, staying a little longer is worth it.",
      },
      {
        type: 'img',
        src: "/articles/salmon-fishing-mistakes/tides-and-gear.webp",
        alt: "Read the water and check your gear: incoming and outgoing tides move baitfish, and the hook, knot, line, leader and drag should be inspected before the next cast",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "5. Ignoring the Small Stuff" },
      {
        type: 'p',
        text: "A dull hook, frayed leader, weak knot, or poorly adjusted drag may seem minor before the first bite. When a salmon takes the bait, any one of them can determine whether you land it.",
      },
      {
        type: 'p',
        text: "Check your knots, leaders, hooks, and drag before fishing. Inspect the line again after landing a fish or dealing with a snag. If you spot damage, retie before casting. If something feels wrong, speak up rather than hoping it will sort itself out.",
      },
      {
        type: 'p',
        text: "On my Catching Chrome trips, I provide the rods, reels, tackle, and bait, and walk anglers through the process. You don't need your own setup or prior experience. Before the first cast, I'll explain how the drag should feel and what to do when a fish runs. Let me know if something gets tangled or doesn't feel right. It's easier to fix a small problem before the next bite.",
      },
      { type: 'h2', text: "The Real Lesson" },
      {
        type: 'p',
        text: "After more than four decades on Oregon's rivers, I know not every fish makes it into the net. Even experienced anglers lose salmon, and no technique guarantees a successful landing.",
      },
      {
        type: 'p',
        text: "Learn from each trip: avoid unnecessary force, stay connected when the fish moves toward you, be patient at the boat, watch the tides, and check your equipment.",
      },
      {
        type: 'p',
        text: "These lessons apply to first-time anglers and seasoned fishermen alike. Before heading out, read my [Oregon fall Chinook fishing guide](/articles/oregon-fall-chinook-salmon-fishing-guide) and [guided fishing trip packing list](/articles/what-to-bring-guided-fishing-trip-oregon).",
      },
      {
        type: 'p',
        text: "Ready to get on the water? [Get in touch with me](/contact), and I'll help you prepare for a great day of fishing. You might not land every salmon, but you'll learn a little more for the next one.",
      },
      { type: 'cta', label: 'Plan a trip with Ryan', href: '/contact' },
    ],
  },
  {
    slug: 'is-a-fishing-guide-worth-it',
    title: "Is a Fishing Guide Worth It? When to Hire One and When to Skip It",
    seoTitle: "Is a Fishing Guide Worth It? When to Hire or Skip One",
    metaDescription:
      "Is a fishing guide worth it in Oregon? Discover when guided fishing trips justify the cost, when to fish independently, and what to consider before booking.",
    excerpt:
      "Is a fishing guide worth it? When a guided Oregon trip justifies the cost, when to fish on your own, and what to check before you book.",
    category: 'Trip Prep',
    date: '2026-12-09',
    readMins: 5,
    image: '/Gallery/opt/20230827_151346-scaled-full.webp',
    imageAlt:
      "Four anglers standing in the shallows beside a Catching Chrome guide boat, each holding a salmon",
    body: [
      { type: 'p', text: "You have one free Saturday in Oregon, the salmon are running, and you have been looking forward to fishing for weeks. Do you spend the morning figuring out where to launch, what bait to use, and where the fish might be holding, or hire someone who already knows the water?" },
      { type: 'p', text: "It raises a practical question: is a fishing guide worth it?" },
      { type: 'p', text: "The answer depends on your experience, equipment, budget, and expectations. At Catching Chrome Guide Service, Captain Ryan brings over 40 years of fishing experience across Oregon's waterways. That experience also means recognizing that not every angler needs a guided trip." },
      { type: 'p', text: "Here's how to decide whether hiring one makes sense for you." },
      { type: 'h2', text: "What Are You Actually Paying for When You Hire a Fishing Guide?" },
      { type: 'p', text: "A guided fishing trip offers more than transportation and access to fishing spots. Much of its value comes from eliminating the guesswork before your first cast." },
      { type: 'p', text: "Local knowledge that changes with the river. A productive fishing spot last weekend might be considerably less productive today. Water temperature, river levels, tides, and fish migration influence where anglers should concentrate their efforts. An experienced Oregon fishing guide understands how to adjust techniques and locations as conditions change." },
      { type: 'p', text: "Equipment without the investment. At Catching Chrome, rods, reels, tackle, bait, and safety equipment are provided, along with cleaning and bagging your catch. For occasional anglers, booking a trip can make more financial sense than purchasing specialized equipment, maintaining a boat, and covering fuel and storage expenses." },
      { type: 'p', text: "Experience and safety on unfamiliar water. Strong currents, changing weather, and commercial boat traffic can make navigating the Columbia River challenging. Fishing with a U.S. Coast Guard certified captain trained in first aid and CPR provides additional reassurance, particularly for inexperienced boaters and families." },
      {
        type: 'img',
        src: "/articles/is-a-fishing-guide-worth-it/what-you-pay-for.webp",
        alt: "What are you really paying for on a guided trip: local knowledge of the river, gear included, and safety and experience on the boat",
        width: 1600,
        height: 901,
        graphic: true,
      },
      { type: 'h2', text: "Five Situations Where a Fishing Guide Is Worth the Money" },
      { type: 'p', text: "1. You're targeting a new species. Knowing how to catch trout doesn't automatically prepare you for salmon or steelhead fishing. Different species require different presentations, equipment, and approaches. A [guided fall Chinook fishing trip](/fall-chinook), for example, provides an opportunity to learn how to present bait, recognize strikes, and fight powerful salmon under experienced supervision." },
      { type: 'p', text: "2. You have limited time in Oregon. If you're visiting Oregon for a weekend, spending an entire day scouting unfamiliar water can be frustrating. A guide helps you make better use of your available fishing time by selecting suitable locations and techniques based on seasonal opportunities and current conditions." },
      { type: 'p', text: "3. You don't own a suitable boat. Bank fishing can be rewarding, but certain productive areas are difficult to reach from shore. Hiring a Columbia River fishing guide opens up additional fishing opportunities without the expense of boat ownership." },
      { type: 'p', text: "4. You're introducing your family to fishing. Children often enjoy fishing more when there is plenty of activity and less waiting. Among our [guided fishing excursions](/excursions), American shad fishing offers opportunities for frequent action, while Dungeness crabbing provides a hands-on experience that encourages everyone to participate." },
      { type: 'p', text: "5. You want to become a better independent angler. Treat a guided trip as a practical lesson rather than simply a chance to catch fish. Ask why your guide changes fishing depths, switches bait, or moves to another location. Understanding those decisions can improve your future fishing trips long after the guided experience ends." },
      {
        type: 'img',
        src: "/articles/is-a-fishing-guide-worth-it/when-a-guide-is-worth-it.webp",
        alt: "When a fishing guide is worth it: targeting a new species, limited time, no boat, family trips and learning new skills",
        width: 1600,
        height: 901,
        graphic: true,
      },
      { type: 'h2', text: "When You Should Probably Skip the Fishing Guide" },
      { type: 'p', text: "Hiring a professional isn't necessary for every outing. Independent fishing may be the better choice when:" },
      {
        type: 'ul',
        items: [
          "You know the water: You're familiar with seasonal patterns, productive locations, and local hazards.",
          "You already have suitable equipment: You own the necessary gear and can safely operate your boat.",
          "You prefer fishing at your own pace: Exploring, experimenting, and enjoying solitude matter more than maximizing fishing opportunities.",
          "Your budget is limited: You have enough time to develop skills gradually through regular practice.",
        ],
      },
      { type: 'p', text: "The Oregon Department of Fish and Wildlife offers a helpful [beginner's guide to fishing](https://myodfw.com/articles/learn-fish), making independent fishing more approachable for newcomers." },
      {
        type: 'img',
        src: "/articles/is-a-fishing-guide-worth-it/guided-vs-on-your-own.webp",
        alt: "Guided fishing compared with fishing on your own: local expertise, gear provided and a structured day versus your own equipment, a flexible schedule and self-paced exploring",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "How Much Does a Guided Fishing Trip Cost in Oregon?" },
      { type: 'p', text: "Catching Chrome's salmon trips start at $150 per person for a half day, while full day salmon trips cost $250 per person. Steelhead and sturgeon trips are priced at $250 per person, with Dungeness crabbing starting at $150 per person." },
      { type: 'p', text: "Review our [guided fishing trip pricing and booking policies](/pricing) before making your decision. Compare the cost against equipment purchases, travel expenses, and the time you would otherwise spend preparing independently." },
      {
        type: 'img',
        src: "/articles/is-a-fishing-guide-worth-it/before-you-book.webp",
        alt: "Before you book a fishing guide, check the captain's credentials, safety training, gear and inclusions, customer reviews, and the weather and cancellation policy",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "Frequently Asked Questions" },
      {
        type: 'faq',
        items: [
          { q: "Does hiring a fishing guide guarantee you'll catch fish?", a: "No. Weather, water conditions, and fish behavior remain unpredictable. A knowledgeable guide can improve your opportunities, but no responsible guide should guarantee a catch." },
          { q: "Do I need a fishing license on a guided trip?", a: "Yes, unless you qualify for an exemption. Check Oregon's [fishing license requirements](https://myodfw.com/fishing/licensing-info) and [current fishing regulations](https://myodfw.com/fishing/regulations) for applicable licenses, tags, endorsements, and harvest restrictions." },
          { q: "What should I check before hiring a fishing guide?", a: "Confirm appropriate credentials, safety training, equipment inclusions, customer reviews, cancellation policies, and how the guide handles unfavorable weather conditions." },
        ],
      },
      { type: 'h2', text: "Make Your Time on the Water Count" },
      { type: 'p', text: "The value of a fishing guide isn't measured solely by the fish you bring home. It's also measured by what you learn, the water you experience, and how confidently you approach your next fishing adventure." },
      { type: 'p', text: "At Catching Chrome Guide Service, we help anglers choose experiences that suit their abilities, interests, and expectations." },
      { type: 'p', text: "Whether you're chasing your first Oregon salmon or introducing your family to fishing, call Captain Ryan at (503) 936-9090 or [plan your guided fishing trip](/contact) to discuss what makes sense for your next adventure." },
      { type: 'cta', label: 'Plan a trip with Ryan', href: '/contact' },
    ],
  },
  {
    slug: 'columbia-river-tides-salmon-fishing',
    title: "How Tides Affect Salmon Fishing on the Lower Columbia River",
    seoTitle: "Lower Columbia Tides and Salmon Fishing | Catching Chrome",
    metaDescription:
      "Learn how flood, ebb, and slack tides shape salmon fishing on the lower Columbia, how river flow changes conditions, and how guides plan around tide windows.",
    excerpt:
      "How flood, ebb and slack tides shape salmon fishing on the lower Columbia, when river flow matters more, and how a guide plans around the tide.",
    category: 'Salmon',
    date: '2026-12-09',
    readMins: 5,
    image: '/Gallery/opt/20240906_191347-scaled-full.webp',
    imageAlt:
      "A woman holding a large chinook salmon at sunset on the Columbia River",
    body: [
      { type: 'p', text: "Most anglers plan salmon trips around the run: spring Chinook in spring, fall Chinook in late summer and fall, and coho in September and October. On the lower Columbia, another schedule is always at work. The tide changes throughout the day, shaping current, fishing conditions, and sometimes the timing of a bite. Understanding how Columbia River tides affect salmon fishing adds another layer to that plan." },
      { type: 'p', text: "When a guide says, “We’ll get another chance at the tide change,” they are watching how water moves through a stretch of river. Knowing the basics helps you understand why fishing can change over a few hours." },
      { type: 'h2', text: "Why the Columbia River Has Tides" },
      { type: 'p', text: "The Pacific’s tidal signal travels far upriver. NOAA Fisheries identifies the base of Bonneville Dam, about 146 miles from the river mouth, as the [upstream limit of tidal influence](https://www.fisheries.noaa.gov/s3/2021-12/ocean-module-nov-2017.pdf#page=9). The effect weakens upriver as the Columbia’s downstream flow competes with the incoming tide. Below the dam, tides affect water levels and currents; under some conditions, an incoming tide can slow or briefly reverse the river’s seaward current." },
      {
        type: 'img',
        src: "/articles/columbia-river-tides-salmon-fishing/tidal-influence-lower-columbia.webp",
        alt: "Map of tidal influence along the lower Columbia River, from the Pacific Ocean and river mouth 146 miles upstream to Bonneville Dam, weakening upstream",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "Tide Terms Every Salmon Angler Should Know" },
      {
        type: 'ul',
        items: [
          "Flood tide: Incoming water moves into the river and levels generally rise.",
          "Ebb tide: Water drains toward the ocean and levels generally fall.",
          "Slack water: A period when tidal current is weak, often near a change in direction.",
          "Tide change: The transition from flood to ebb, or ebb to flood.",
        ],
      },
      {
        type: 'img',
        src: "/articles/columbia-river-tides-salmon-fishing/flood-ebb-slack.webp",
        alt: "Flood tide with incoming water and rising levels, ebb tide with outgoing water and falling levels, and slack water with weak tidal current",
        width: 1600,
        height: 895,
        graphic: true,
      },
      { type: 'p', text: "High or low water does not always coincide with the current turn. NOAA notes that the [relationship between tide levels and slack current](https://tidesandcurrents.noaa.gov/faq.html) varies by location. A tide table predicts water levels; current predictions describe water moving past your boat." },
      { type: 'p', text: "A typical tidal day includes [two highs and two lows](https://www.noaa.gov/jetstream/ocean/tides), with about 6 hours between a high and the next low. Heights can differ, and times shift daily. Around new and full moons, the range is usually greater ([spring tides](https://oceanservice.noaa.gov/facts/springtide.html)); around first- and third-quarter moons, it is smaller ([neap tides](https://oceanservice.noaa.gov/facts/springtide.html)). River flow still shapes the conditions anglers experience." },
      { type: 'h2', text: "How Tides Can Affect Salmon Fishing" },
      { type: 'p', text: "Tides do not switch salmon on like a light. Their effects depend on the run, river section, water conditions, and freshwater flow. Changing current can still alter how you fish." },
      { type: 'p', text: "Current and presentation. As speed or direction changes, bait and lures travel differently. A setup may need an adjustment to depth, weight, or position." },
      { type: 'p', text: "Travel routes and holding water. Rising and falling water can shift current seams, channel edges, and travel lanes. A productive spot at one stage may fish differently a few hours later." },
      { type: 'p', text: "The bite window. Guides watch periods when current slows or changes direction. Some days bring a flurry around a turn; other days, salmon bite during a steady push. A tide change is a window to watch, not a guarantee." },
      {
        type: 'img',
        src: "/articles/columbia-river-tides-salmon-fishing/current-and-presentation.webp",
        alt: "Underwater view of a salmon following a travel route along a current seam, with a lure showing how current changes presentation",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "When River Flow Matters More Than the Tide" },
      { type: 'p', text: "The Columbia carries a powerful volume of freshwater toward the Pacific. The downstream flow competes with the ocean tide, and the [tidal influence generally weakens farther upriver](https://www.estuarypartnership.org/sea-level-rise-impacts-lower-columbia-river-and-estuary). During lower-flow periods, the ocean’s signal can have a stronger effect inland. Wind and channel conditions also shape the water, so a guide weighs tide predictions alongside river levels and weather." },
      { type: 'h2', text: "How to Read a Tide Table Before Your Trip" },
      { type: 'p', text: "NOAA provides free [tide predictions for Columbia River stations](https://tidesandcurrents.noaa.gov/tide_predictions). Choose the station nearest your fishing area because timing and tidal range vary upriver. Check high and low water times and heights, then review the moon phase. Where available, compare predictions with tidal-current forecasts. Treat them as planning tools, since actual conditions can differ." },
      { type: 'h2', text: "How Guides Plan Around the Tide" },
      { type: 'p', text: "A guide matches the fishing area, technique, and schedule to the expected current. That may mean choosing a launch time for a favorable window, moving as the flow shifts, or staying patient through a slower period. Do not judge the day by its first hour; the best opportunity may come later." },
      { type: 'p', text: "For seasonal context, read our [guide to choosing between spring and fall Chinook](/articles/spring-vs-fall-chinook-oregon) and our [October coho fishing report](/articles/columbia-river-fishing-report-october)." },
      {
        type: 'img',
        src: "/articles/columbia-river-tides-salmon-fishing/how-a-guide-plans-the-tide.webp",
        alt: "How a fishing guide plans a lower Columbia River salmon trip: tide predictions, river flow, weather and fishing location",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "Safety on Tidal Water" },
      { type: 'p', text: "Strong currents, wind, and changing conditions near the river mouth can make some stretches challenging. Follow your captain’s instructions, wear required safety equipment, and be prepared for the captain to change plans or cancel when conditions are unsafe." },
      {
        type: 'faq',
        items: [
          { q: "Is the entire Columbia River affected by tides?", a: "No. Tidal influence reaches the base of Bonneville Dam. Above it, the river is not subject to the ocean’s daily tidal cycle." },
          { q: "Is the tide change always the best time to catch salmon?", a: "No. It can be productive, but timing varies with the run, location, river flow, and conditions. Salmon may also bite during a steady current." },
          { q: "Can a tide app tell me when the current will turn?", a: "Not from water levels alone. High or low tide does not always coincide with slack current, so check current predictions and ask your guide how the timing relates to your fishing area." },
        ],
      },
      { type: 'h2', text: "Plan Your Trip With the Tide in Mind" },
      { type: 'p', text: "Captain Ryan reads the tide alongside river flow and local conditions. Whether you are looking at [Spring Chinook trips](/spring-chinook) or [Fall Chinook trips](/fall-chinook), ask which tide window makes sense for your date. To discuss your plans, [contact Catching Chrome Guide Service](/contact) or call (503) 936-9090." },
      { type: 'cta', label: 'Plan a trip with Ryan', href: '/contact' },
    ],
  },
  {
    slug: 'columbia-river-sturgeon-fishing-trip',
    title: "Columbia River Sturgeon Fishing: What a Guided Trip Looks Like",
    seoTitle: "Columbia River Sturgeon Fishing Trip | Catching Chrome",
    metaDescription:
      "A Columbia River sturgeon trip looks different from a salmon trip. Here is what guests can actually expect on a guided Catching Chrome sturgeon charter.",
    excerpt:
      "Why a sturgeon day is anchored, what the bite and the fight feel like, the catch and release rules, and what the trip costs.",
    category: 'Sturgeon',
    date: '2026-12-16',
    readMins: 6,
    image: '/sturgeon.webp',
    imageAlt:
      "An angler holding a white sturgeon aboard a Catching Chrome boat on the Columbia River",
    body: [
      { type: 'p', text: "If you have fished the Columbia for salmon, you already know what that day feels like. Rods out, boat moving, something happening most of the time. A sturgeon trip on the same river runs almost nothing like it, and guests who book one expecting a salmon day are often surprised by the first two hours. The boat stops. The anchor goes down. Then everyone waits." },
      { type: 'p', text: "That waiting is the fishing, not a gap in it. A Columbia River sturgeon fishing guide builds the day around sitting on top of fish that feed on the bottom and take their time about it. Here is what happens once the anchor drops, what the fight feels like, and why most of these fish go back in the water." },
      {
        type: 'img',
        src: "/articles/columbia-river-sturgeon-fishing-trip/cover.webp",
        alt: "Cover graphic for a Columbia River sturgeon fishing guide trip, showing a white sturgeon and the key facts: anchored with bait on the bottom, May to July, mostly catch and release",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "Why the day is anchored instead of moving" },
      { type: 'p', text: "Sturgeon feed on the bottom in deep, moving water. You cannot cover ground for them the way you can for Chinook, so the approach is the opposite: find holding water, park on it, and put bait where the fish already are." },
      {
        type: 'img',
        src: "/articles/columbia-river-sturgeon-fishing-trip/salmon-day-vs-sturgeon-day.webp",
        alt: "Side by side comparison of a Columbia River salmon day and a sturgeon day, showing a moving boat and a bite that announces itself against an anchored boat, long waits, a building bite and one barbless hook",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'p', text: "Catching Chrome runs its sturgeon trips on the Columbia from an anchored boat with bait on heavy gear, which is the standard way this fishery is fished. [ODFW's own sturgeon guidance](https://myodfw.com/articles/sturgeon-fishing-oregon) describes the same setup: enough weight to hold bait on the bottom, and stout gear to handle what picks it up. Common Oregon baits include sand shrimp, nightcrawlers, smelt, pickled herring, squid and anchovy." },
      { type: 'p', text: "One rule shapes the rig more than anything else: [only one single-point, barbless hook may be used for sturgeon](https://www.eregulations.com/oregon/fishing/columbia-river-zone). That is not a guide preference, it is the regulation." },
      {
        type: 'img',
        src: "/articles/columbia-river-sturgeon-fishing-trip/anchored-sturgeon-setup.webp",
        alt: "Diagram of the anchored Columbia River sturgeon setup, with the anchor set, the weight holding bait on the bottom and one single-point barbless hook",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "What a sturgeon bite actually looks like" },
      { type: 'p', text: "This is the part that catches salmon anglers out. A salmon bite tends to announce itself. A sturgeon bite does not." },
      { type: 'p', text: "The rod tip moves a little. It stops. It moves again. A sturgeon will mouth a bait, reposition it, and come back to it, which is why the bite builds instead of snapping. Picking the rod up at the first tap usually pulls the bait away from the fish." },
      { type: 'p', text: "So the guide watches the rods and calls the moment. Your job is to wait for that call, then pick up, reel down, and lean into it. The technique is simple. Holding on is the hard part." },
      { type: 'h2', text: "The fight is a different kind of work" },
      { type: 'p', text: "A big winter steelhead tests your timing. A sturgeon tests your back and your forearms." },
      { type: 'p', text: "White sturgeon are the largest freshwater fish in North America. [ODFW notes they can reach 20 feet](https://myodfw.com/fishing/species/white-sturgeon), though most rarely get over 10 feet, and that they may live well over 100 years and may not mature until they are 25. A fish that has been growing in this river for decades does not come up quickly, and it does not care which way your boat is pointed." },
      { type: 'p', text: "Expect a few things that do not happen on a salmon rod:" },
      {
        type: 'ul',
        items: [
          "Long, slow runs. The fish often just leaves, steadily, and there is nothing to do but hold the rod and let the drag work.",
          "A boat that has to move. ODFW's guidance for fighting a large sturgeon from a boat is to [release the anchor and follow the fish](https://myodfw.com/articles/sturgeon-fishing-oregon).",
          "Sore arms afterward. One fish can take a while, and most guests want the next one anyway.",
        ],
      },
      { type: 'h2', text: "Most Columbia River sturgeon fishing is catch and release" },
      { type: 'p', text: "This is the single biggest thing to understand before booking, and it is worth being plain about it." },
      { type: 'p', text: "Retention of sturgeon on the Columbia River mainstem, from Buoy 10 up to McNary Dam, is closed with 1 exception under [ODFW's current regulation update](https://myodfw.com/articles/regulation-updates). The exception is the John Day Pool, between John Day Dam and McNary Dam. It opens from February 1 to March 31, 2027, or until the quota is met, which is before our season starts in May. Catch-and-release is still open, and that is what guided trips are built around. Retention seasons are set by the states each year and are tightly controlled, so ask what applies to your dates when you book." },
      { type: 'p', text: "Two handling rules follow from that, and both are regulations rather than etiquette:" },
      {
        type: 'ul',
        items: [
          "Big fish stay wet. Sturgeon over 54 inches in fork length [cannot be removed from the water, totally or in part](https://www.eregulations.com/oregon/fishing/columbia-river-zone). Photos happen alongside the boat, not with the fish in your lap.",
          "Released fish go back immediately. ODFW's rule is that sturgeon must be returned to the water immediately and unharmed.",
        ],
      },
      {
        type: 'img',
        src: "/articles/columbia-river-sturgeon-fishing-trip/sturgeon-rules.webp",
        alt: "Three Oregon sturgeon rules: retention closed except in the John Day Pool from February 1 to March 31, 2027, fish over 54 inches fork length stay in the water, and released sturgeon go back immediately",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'p', text: "That changes what a trophy photo looks like. It does not change the fight, which is why most people book the trip." },
      { type: 'h2', text: "Season, closures and paperwork" },
      { type: 'p', text: "Catching Chrome runs sturgeon trips from May through July. There is one closure inside that window that is easy to miss: sturgeon angling is prohibited from May 1 through August 31 in the [spawning sanctuary that runs roughly nine miles downstream of Bonneville Dam](https://www.eregulations.com/oregon/fishing/columbia-river-zone). Catch and release is open elsewhere on the mainstem during those months, so a May or June trip simply fishes water outside that stretch." },
      { type: 'p', text: "On paperwork, sturgeon sits in the same group as salmon and steelhead. Every angler needs a license and a Combined Angling Tag to fish for sturgeon, including catch and release, plus a Columbia River Basin Endorsement on the Columbia. Age does not get anyone out of it. Youth 11 and younger need a [free Youth Angling License and a Juvenile Combined Angling Tag](https://www.dfw.state.or.us/resources/licenses_regs/youth.asp) for sturgeon, and youth 12 to 17 need a Youth License and a Juvenile Combined Angling Tag. If you are deciding between an Oregon and a Washington license for a Columbia trip, that is covered in more detail in [our guide to which license you need](/articles/oregon-washington-fishing-license-columbia-river)." },
      {
        type: 'img',
        src: "/articles/columbia-river-sturgeon-fishing-trip/season-closure-paperwork.webp",
        alt: "Catching Chrome sturgeon season from May to July, the May 1 to August 31 spawning sanctuary closure below Bonneville Dam, and the three pieces of paperwork every angler needs",
        width: 1600,
        height: 900,
        graphic: true,
      },
      { type: 'h2', text: "What the trip costs and what you bring" },
      { type: 'p', text: "A sturgeon trip is $250 per person, with a $50 per person deposit to hold the date. Rods, reels, tackle and bait are included, and so is cleaning your catch when a season allows one." },
      { type: 'p', text: "What you bring matters more here than on a moving boat. An anchored boat in June gets full sun, so sun protection, polarized sunglasses, food and drinks, and a camera or phone are worth packing. [Our checklist for a guided Oregon trip](/articles/what-to-bring-guided-fishing-trip-oregon) covers the rest." },
      {
        type: 'faq',
        items: [
          { q: "Can I keep a Columbia River sturgeon?", a: "Not during our May through July season, under the rules listed now. ODFW lists 1 opening for 2027: the John Day Pool, from February 1 to March 31 or until the quota is met. Retention is closed on the rest of the mainstem, so guided trips run catch and release. Seasons are set annually, so ask about your dates." },
          { q: "How long does a sturgeon fight last?", a: "Longer than a salmon fight, and it depends on the fish. A large one can take many minutes of steady pressure, and the boat may need to come off the anchor to follow it." },
          { q: "Is a sturgeon trip good for a first-time angler?", a: "Yes, because the rod work is simple. The honest caveat is patience: there are quiet stretches between bites, and the fight itself is physical." },
          { q: "Why can't we lift the big ones out for a photo?", a: "Sturgeon over 54 inches in fork length cannot be removed from the water at all under Oregon rules. The photo gets taken with the fish in the water next to the boat." },
        ],
      },
      { type: 'h2', text: "Book a Columbia River sturgeon trip" },
      { type: 'p', text: "Catching Chrome Guide Service runs guided trips on the Columbia River and Oregon coastal streams with Captain Ryan, a certified U.S. Coast Guard captain, and has flexible launch points across Oregon waters. If you want the hardest pull in the river, look at the [sturgeon trip details](/sturgeon), [check current pricing](/pricing), or call Captain Ryan at (503) 936-9090 to talk through dates for the May through July season." },
      { type: 'cta', label: 'Plan a trip with Ryan', href: '/contact' },
    ],
  },
  {
    slug: 'how-to-book-company-fishing-trip-oregon',
    title: "How to Book a Company Fishing Trip in Oregon",
    seoTitle: "How to Book a Company Fishing Trip in Oregon | Catching Chrome",
    metaDescription:
      "Handed the company outing this year? Here is how to book a company fishing trip in Oregon, from headcount and quote to invoicing, COI and guest licenses.",
    excerpt:
      "How a group day gets quoted, what the per person rate covers, the invoice and COI paperwork, and the licenses every guest needs.",
    category: 'Trip Prep',
    date: '2026-12-17',
    readMins: 6,
    image: '/Gallery/opt/rsw_1280h_960-3-full.webp',
    imageAlt: "Sunrise over the Columbia River with boats spread across calm water",
    body: [
      { type: 'p', text: "Someone at your company gets handed the outing every year. The headcount changes 3 times, 2 people cannot make the Friday, finance wants a single invoice instead of 20 receipts, and half the group has never held a fishing rod. That is usually the point where a fishing day stops sounding simple. Booking a company fishing trip in Oregon is not the same job as booking a table for 20." },
      { type: 'p', text: "A restaurant adds chairs. A guide service has to add boats, guides, and launch space, on a date when the river is actually fishing well. Here is how to book a company fishing trip in Oregon without guessing." },
      {
        type: 'img',
        src: "/articles/how-to-book-company-fishing-trip-oregon/six-anglers-or-sixty.webp",
        alt: "Three guide boats fishing together on an Oregon river for a company fishing trip, quoted per person with one invoice and a COI on request",
        width: 1456,
        height: 819,
        graphic: true,
      },
      { type: 'h2', text: "Why a group booking works differently from a single boat" },
      { type: 'p', text: "Most guide services sell you one boat, with a fixed number of seats. A group of 20 then becomes 4 bookings on 4 separate days, or a long argument about who gets left out." },
      { type: 'p', text: "Catching Chrome handles it the other way around. The company runs a [coordinated fleet](/commercial), so multiple boats fish the same water on the same day and the group stays together. Its own commercial page puts the range plainly: six anglers or sixty. [A team day](/articles/team-building-fishing-trip-oregon) where everyone swaps stories at the same ramp afterward beats 4 groups fishing 4 Saturdays." },
      { type: 'h2', text: "How a company fishing trip gets quoted" },
      { type: 'p', text: "Commercial bookings are [quoted per person and cover the whole day](/commercial). There are no per-boat charges and no separate line items for gear rental, so the number you approve is the number you pay." },
      { type: 'p', text: "Captain Ryan sends a written quote once he knows 3 things: the headcount, the dates you are considering, and the purpose of the day. That last one matters. A client entertaining day and a 20 person reunion get planned differently, even on the same river." },
      { type: 'p', text: "What the per person rate already covers, per the commercial page:" },
      {
        type: 'img',
        src: "/articles/how-to-book-company-fishing-trip-oregon/what-the-rate-covers.webp",
        alt: "What the per person company charter rate covers, from boats and gear to fish cleaning and packing",
        width: 1456,
        height: 819,
        graphic: true,
      },
      {
        type: 'ul',
        items: [
          "Multiple boats run as one group, so a large party fishes together rather than splitting across dates.",
          "All rods, reels, tackle, and bait, with nothing rented separately on the day.",
          "Licensed and insured captains on every vessel in the group.",
          "Fish filleting, cleaning, and packing, so guests leave with their catch ready for the freezer.",
          "Flexible launch points on Oregon rivers, picked to suit the group rather than a fixed dock.",
        ],
      },
      { type: 'h2', text: "One invoice, and the paperwork finance will ask for" },
      { type: 'p', text: "Company bookings get invoicing rather than a pile of individual payments, and certificate of insurance (COI) paperwork is available on request." },
      {
        type: 'img',
        src: "/articles/how-to-book-company-fishing-trip-oregon/one-invoice-coi.webp",
        alt: "One group, one invoice and a certificate of insurance for an Oregon company fishing booking",
        width: 1456,
        height: 819,
        graphic: true,
      },
      { type: 'p', text: "If procurement or HR needs that COI before they sign anything off, ask for it when you request the quote, not the week of the trip. That keeps the booking out of an approval queue." },
      { type: 'p', text: "The [published booking terms](/pricing) set a $50 per person deposit to hold the date, with the balance due on the trip day, and a 14 day cancellation window for a full refund or a reschedule. For a company booking, ask Ryan how that deposit sits alongside the invoice." },
      { type: 'h2', text: "What every guest needs before the boat leaves" },
      { type: 'p', text: "The charter rate does not include state fishing licenses. Each guest buys their own, and this is the thing group organizers most often forget until the morning of the trip. The requirements differ by age, so do not send one blanket instruction to the whole invite list." },
      { type: 'p', text: "According to [ODFW](https://myodfw.com/articles/how-buy-fishing-license) and [Oregon's sport fishing regulations](https://www.eregulations.com/oregon/fishing/license-information):" },
      {
        type: 'img',
        src: "/articles/how-to-book-company-fishing-trip-oregon/guest-license-by-age.webp",
        alt: "Oregon fishing license requirements by age for guests on a guided group charter: 11 and under, 12 to 17, and 18 and older",
        width: 1456,
        height: 819,
        graphic: true,
      },
      {
        type: 'ul',
        items: [
          "Anglers 18 and older need an Oregon angling license, plus the appropriate tags and endorsements.",
          "Guests aged 12 to 17 need a $10 Youth License, which also covers hunting, shellfish, and the Columbia River Basin Endorsement.",
          "Children 11 and under need a [free Youth Angling License](https://www.dfw.state.or.us/resources/licenses_regs/youth.asp), plus a Juvenile Combined Angling Tag, to fish for salmon, steelhead, or sturgeon. They need nothing at all for crab or clams.",
          "Every angler, whatever their age, needs a [valid Combined Angling Tag](https://www.eregulations.com/oregon/fishing/license-information) to fish for salmon, steelhead, or sturgeon, and that includes catch and release.",
          "A Columbia River Basin Endorsement is required, again regardless of age, for salmon, steelhead, or sturgeon in the mainstem Columbia and the rivers that feed it.",
        ],
      },
      { type: 'p', text: "Licenses can be [bought online through ODFW](https://myodfw.com/articles/how-buy-fishing-license), and one person can buy them on behalf of others. Send the link with the trip confirmation and give people a week." },
      { type: 'h2', text: "Picking the date and the water" },
      { type: 'p', text: "You do not have to choose the river. Once Ryan has your dates, he picks the water running best on those days and builds the fleet around it. Launch points named on the site include Willamette Park in the Portland area, St. Helens, Scappoose, Rainier, Hood River, and Garibaldi on the coast." },
      { type: 'p', text: "Season shapes the day too. [Winter steelhead](/winter-steelhead) runs December through April, and the other trips have their own windows. If your outing date is fixed, say so and let the river be the variable. If it is flexible, say that instead, since it usually buys you a better bite." },
      { type: 'p', text: "If the weather turns, the Captain's Guarantee covers a cancellation by the captain for weather, river safety, or unforeseen events, with a full refund or a reschedule." },
      { type: 'h2', text: "3 steps from headcount to the water" },
      { type: 'p', text: "The commercial page lays it out in 3 steps:" },
      {
        type: 'img',
        src: "/articles/how-to-book-company-fishing-trip-oregon/three-steps-to-the-water.webp",
        alt: "The 3 steps from headcount to the water for an Oregon group fishing charter: tell us the group, we build the fleet, everyone fishes",
        width: 1456,
        height: 819,
        graphic: true,
      },
      {
        type: 'ul',
        items: [
          "Tell us the group. Share the headcount, your target dates, and what the day is for.",
          "We build the fleet. Ryan assembles the right number of boats and guides, picks the river running best on your dates, and sends a written quote.",
          "Everyone fishes. You show up. Gear, safety, coaching, and the catch are handled, and your group goes home with fish.",
        ],
      },
      { type: 'h2', text: "Questions group organizers ask" },
      {
        type: 'faq',
        items: [
          { q: "How far ahead should we book a company outing?", a: "As early as your dates are known. A large group on a peak weekend needs more lead time than 6 people midweek." },
          { q: "Can we invoice the trip to the company?", a: "Yes. Invoicing is provided for company bookings, and certificate of insurance paperwork is available on request." },
          { q: "What if some of the group has never fished?", a: "That is normal on a company day. Coaching is part of what the guides do, and all gear is provided, so nobody needs to bring anything." },
          { q: "Do guests need their own fishing license?", a: "Yes, every guest buys their own, and the rules vary by age. Salmon, steelhead, and sturgeon trips also need a Combined Angling Tag for every angler, whatever their age, plus a Columbia River Basin Endorsement if the trip is on the Columbia or a river that feeds it." },
        ],
      },
      { type: 'h2', text: "Get a quote for your group" },
      { type: 'p', text: "Catching Chrome Guide Service runs guided trips out of the Portland area, St. Helens, Scappoose, Rainier, Hood River, and Garibaldi, across the Columbia River Gorge and Oregon's coastal rivers. If you are planning a team day, a client trip, or a big private party, send Captain Ryan your headcount and dates through the [group charter page](/commercial) or the [contact page](/contact). You can also call (503) 936-9090." },
      { type: 'cta', label: 'Request a group quote', href: '/commercial' },
    ],
  },
  {
    slug: "columbia-river-shad-run",
    title: "Columbia River Shad Run: Oregon's Most Underrated Trip",
    seoTitle: "Columbia River Shad Run | Catching Chrome",
    metaDescription: "Planning a first fishing trip? The Columbia River shad run brings light rods and steady action each spring. Here is when it peaks and what a guest needs.",
    excerpt: "When the Columbia River shad run peaks, how the anchored fishing works, why it suits kids and first-timers, and the license each guest needs.",
    category: "Trip Prep",
    date: "2026-12-24",
    readMins: 6,
    image: "/Gallery/opt/rsw_1280h_960-5-full.webp",
    imageAlt: "A family with a young child aboard a Catching Chrome guide boat, rods out on the river",
    body: [
      {
        type: "p",
        text: "Picking a first fishing trip for someone is harder than it looks. [Spring Chinook](/articles/spring-vs-fall-chinook-oregon) days can be slow. [Winter steelhead](/articles/oregon-winter-steelhead-fishing-guide) takes real technique, often in cold rain. If your guest is 8 years old, or an adult who hates sitting still, a long quiet morning can put them off fishing.",
      },
      {
        type: "p",
        text: "The Columbia River shad run is a good answer. Catching Chrome calls it [the most underrated fishery in Oregon](/american-shad). Each spring, American shad push up the river by the millions. Once a boat finds a school, the bites can keep coming. This guide covers when the run happens and how the fishing works. It also covers the paperwork, and when shad is the wrong trip to book.",
      },
      {
        type: "img",
        src: "/articles/columbia-river-shad-run/cover.webp",
        alt: "Cover graphic for the Columbia River shad run, showing a school of American shad and 3 key facts: mid May to mid June, light tackle, kids and first-timers",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "h2",
        text: "What kind of fish is an American shad?",
      },
      {
        type: "p",
        text: "Shad are the largest member of the herring family. They are bony, with [silver sides and a row of dark spots](https://wdfw.wa.gov/species-habitats/species/alosa-sapidissima). [ODFW lists them at 3 to 5 pounds](https://myodfw.com/articles/shad-fishers-delight), and a big one is 6 pounds.",
      },
      {
        type: "p",
        text: "Like salmon, shad live in the ocean and come back to fresh water to spawn. Unlike salmon, they are not from here. Shad from the Atlantic coast were [planted in California's Sacramento River in 1871](https://nwcouncil.org/history/Shad), and about 5 years later people were catching them in the Columbia.",
      },
      {
        type: "h2",
        text: "How big does the Columbia River shad run get?",
      },
      {
        type: "p",
        text: "The run is counted in millions of fish. A [2026 joint staff report from Oregon and Washington](https://dfw.state.or.us/fish/OSCRP/CRM/reports/26_reports/2026%20OR_WA%20Spring%20Joint%20Staff%20Report.pdf#page=32) puts it at just over 1 million in 2011 and at a record of more than 7 million in 2019. The 2025 run, the latest in the report, was at least 3.6 million.",
      },
      {
        type: "img",
        src: "/articles/columbia-river-shad-run/run-size.webp",
        alt: "Bar chart of Columbia River shad run size: over 7 million fish in the 2019 record year and at least 3.6 million in 2025",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "p",
        text: "What does that mean for your day? The [Northwest Power and Conservation Council](https://nwcouncil.org/history/Shad) says catches of 20 to 30 shad a day are not unusual. That is a general figure for the river, not a promise for your trip.",
      },
      {
        type: "h2",
        text: "How shad fishing works from a boat",
      },
      {
        type: "p",
        text: "Shad swim upriver close to the bottom, in very narrow lines. The left side of a boat can be busy while the right side gets nothing, so position matters. [ODFW describes the usual method](https://myodfw.com/articles/shad-fishers-delight): anchor in about 20 feet of fairly swift current, then shift sideways until the bites start.",
      },
      {
        type: "img",
        src: "/articles/columbia-river-shad-run/anchored-shad-setup.webp",
        alt: "Diagram of an anchored shad fishing setup, with a 3-way swivel, a 1 to 3 ounce sinker, 2 to 3 foot leaders and a shad dart near the river bottom",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "p",
        text: "The gear is simple:",
      },
      {
        type: "ul",
        items: [
          "A sinker of 1 to 3 ounces keeps everything down near the fish.",
          "A 3-way swivel joins the main line, the sinker and the lure.",
          "Leaders of 2 to 3 feet are short lines from the swivel to the sinker and the lure.",
          "A shad dart, tiny spoon or small grub is the lure. A shad dart is a small weighted lure. The best color can change from day to day.",
        ],
      },
      {
        type: "p",
        text: "On a Catching Chrome trip, the rods are rigged before you step on board. Captain Ryan works the boat until fish show on the sounder, the screen that shows what is under the hull. Then he keeps you on the school for as long as it bites. The [shad trip page](/american-shad) says the technique takes about 5 minutes to learn.",
      },
      {
        type: "h2",
        text: "Why shad suits kids and first-timers",
      },
      {
        type: "p",
        text: "Catching Chrome says this is the trip it recommends most for children and first-time anglers. The reasons are practical:",
      },
      {
        type: "ul",
        items: [
          "Short waits. When a school is under the boat, there is not much time to get bored.",
          "Light rods. Shad hit hard, but the spinning gear is light enough for small hands.",
          "Milder weather. Late spring means no winter rain gear and no cold start before dawn. Pack sunscreen, because the sun is stronger than it feels.",
        ],
      },
      {
        type: "p",
        text: "Tell Ryan the children's ages when you book so he can plan the day around them. Our [packing checklist](/articles/what-to-bring-guided-fishing-trip-oregon) covers snacks, spare clothes and sun protection. Still choosing between family trips? Read [whether a crab charter is good for kids](/articles/dungeness-crab-charter-good-for-kids).",
      },
      {
        type: "h2",
        text: "When to go, and what paperwork you need",
      },
      {
        type: "p",
        text: "Catching Chrome runs shad trips from mid May to mid June. ODFW says shad start to show around Mother's Day and are usually tapering off by Independence Day. [Daily counts at Bonneville Dam peak in June](https://dfw.state.or.us/fish/OSCRP/CRM/reports/26_reports/2026%20OR_WA%20Spring%20Joint%20Staff%20Report.pdf#page=32). The best week moves each year with water temperature and flow, so call before you fix a date.",
      },
      {
        type: "p",
        text: "There is a closure just before the season. The [2027 Oregon Sport Fishing Regulations](https://www.eregulations.com/assets/docs/guides/27ORFW_LR_2026-12-01-173544_vgpp.pdf#page=75) close shad fishing from April 1 to May 15. The closed stretch runs from the Buoy 10 line, at the river mouth, up to Bonneville Dam. Rules can change during the year, so check [ODFW's regulation updates](https://myodfw.com/articles/regulation-updates) close to your trip.",
      },
      {
        type: "img",
        src: "/articles/columbia-river-shad-run/season-closure-license.webp",
        alt: "Catching Chrome shad season from mid May to mid June, the April 1 to May 15 closure below Bonneville Dam, and the license rule for each age group",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "p",
        text: "The license side is simpler than it is for salmon:",
      },
      {
        type: "ul",
        items: [
          "Guests 18 and older need an Oregon angling license. A [1 day angling and shellfish license](https://www.eregulations.com/assets/docs/guides/27ORFW_LR_2026-12-01-173544_vgpp.pdf#page=9) costs $29 in 2027.",
          "Guests aged 12 to 17 need the [$10 Youth License](https://myodfw.com/articles/how-buy-oregon-fishing-license).",
          "Children 11 and under do not need a license for a shad-only day. [Oregon's license rule starts at age 12](https://www.eregulations.com/oregon/fishing/license-information). At 11 and under, the [free youth license and paid tag](https://www.dfw.state.or.us/resources/licenses_regs/youth.asp) are only for salmon, steelhead, sturgeon and Pacific halibut.",
        ],
      },
      {
        type: "p",
        text: "The [Combined Angling Tag](https://www.eregulations.com/oregon/fishing/license-information) is for salmon, steelhead, sturgeon and Pacific halibut. The [Columbia River Basin Endorsement](https://myodfw.com/articles/who-needs-columbia-river-basin-endorsement) is for salmon, steelhead and sturgeon. A day spent only on shad needs neither. Add any of those fish to the trip and the rules change. Already hold a Washington license? [Our guide to Oregon and Washington licenses](/articles/oregon-washington-fishing-license-columbia-river) explains when it works.",
      },
      {
        type: "h2",
        text: "When shad is not the right trip",
      },
      {
        type: "p",
        text: "Look at another trip if:",
      },
      {
        type: "ul",
        items: [
          "You want fillets for dinner. Shad are bony. They are good smoked and the roe (the eggs) is prized, but this is not a salmon dinner.",
          "You want a very big fish. Look at [sturgeon](/articles/columbia-river-sturgeon-fishing-trip) or [fall Chinook](/fall-chinook) instead.",
          "You can only travel in fall or winter. The shad run will be over. Our [full list of trips](/excursions) covers the other options.",
        ],
      },
      {
        type: "img",
        src: "/articles/columbia-river-shad-run/is-shad-your-trip.webp",
        alt: "Side by side guide to who should book a shad trip and who should pick another Oregon fishing trip",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "h2",
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        items: [
          {
            q: "When is the best time to catch shad on the Columbia River?",
            a: "Daily counts at Bonneville Dam peak in June, and Catching Chrome runs trips from mid May to mid June. Ask Captain Ryan which week looks best when you call.",
          },
          {
            q: "Is there a limit on shad in Oregon?",
            a: "No. Oregon sets no size limit and no daily limit on Columbia River shad. ODFW still asks people to keep only what they will use.",
          },
          {
            q: "Do you have to keep the shad you catch?",
            a: "No. Many guests fish for the action and let them go. If you keep some, they are cleaned and bagged before you leave the ramp. Some anglers save shad as bait for crab, halibut or sturgeon.",
          },
          {
            q: "How much does a guided shad trip cost?",
            a: "Shad trips are quoted per group, so there is no set rate on the pricing page. Call with your group size and dates. A $50 per person deposit holds the date, and you get a full refund if you cancel 14 or more days ahead.",
          },
        ],
      },
      {
        type: "h2",
        text: "Book your spot for the 2027 shad run",
      },
      {
        type: "p",
        text: "The season is only about 4 weeks long, so call early. Catching Chrome Guide Service launches from ramps in the Portland area, St. Helens, Rainier and Hood River. Your launch point is confirmed 1 to 2 days ahead, based on where the run is. See the [American shad trip details](/american-shad), send your group size and the children's ages through the [contact page](/contact), or call Captain Ryan at (503) 936-9090.",
      },
    ],
  },
  {
    slug: "oregon-fishing-calendar-2027",
    title: "Oregon Fishing Calendar 2027: Which Trip to Book and When",
    seoTitle: "Oregon Fishing Calendar 2027 | Catching Chrome",
    metaDescription: "This Oregon fishing calendar 2027 guide matches your free dates to the right trip, from winter steelhead to fall Chinook, and flags the closures to avoid.",
    excerpt: "Match your free dates to the right Oregon trip in 2027, month by month, with the state closures to plan around and the license each guest needs.",
    category: "Trip Prep",
    date: "2026-12-28",
    readMins: 7,
    image: "/Gallery/opt/rsw_1280h_960-full.webp",
    imageAlt: "An angler holding up a large salmon aboard a Catching Chrome guide boat on the river",
    body: [
      {
        type: "p",
        text: "You have a week off in May, or 1 free weekend in September, and you want to spend it fishing. The hard part is knowing what will be in the river on those dates. Pick the wrong month and the fish you had in mind may not be there.",
      },
      {
        type: "p",
        text: "This Oregon fishing calendar 2027 guide starts with your dates, not the fish. It covers [every trip Catching Chrome Guide Service runs](/excursions), season by season. It also shows the state closures to plan around and the dates that tend to book first.",
      },
      {
        type: "img",
        src: "/articles/oregon-fishing-calendar-2027/cover.webp",
        alt: "Cover graphic for the Oregon fishing calendar 2027 guide, with drawings of a salmon, a shad, a sturgeon and a Dungeness crab",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "h2",
        text: "Your 2027 Oregon fishing calendar, month by month",
      },
      {
        type: "p",
        text: "Salmon, steelhead and shad live in the ocean and come back to fresh water to spawn. Each run arrives in its own window, so the right trip changes with the month. [Water temperature and river flow](/spring-chinook) can move a run earlier or later. Treat these dates as a plan, not a promise.",
      },
      {
        type: "img",
        src: "/articles/oregon-fishing-calendar-2027/fishing-calendar.webp",
        alt: "Month by month chart of 6 Oregon trips: winter steelhead, spring Chinook, sturgeon, American shad, fall Chinook and ocean crabbing",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "h2",
        text: "January to April: winter steelhead",
      },
      {
        type: "p",
        text: "[Winter steelhead trips](/winter-steelhead) run from December to April on Oregon's coastal rivers. These rivers rise and drop quickly with rain, so nobody can name the best week in advance. Captain Ryan checks water levels 1 or 2 days before each trip. If the river cannot be fished, the day is rescheduled.",
      },
      {
        type: "p",
        text: "This is the most technical trip Catching Chrome runs. If you have never fished, Ryan will usually suggest shad or salmon first. Our [winter steelhead guide](/articles/oregon-winter-steelhead-fishing-guide) explains what the day is like.",
      },
      {
        type: "h2",
        text: "Mid March to July: spring Chinook, sturgeon and shad",
      },
      {
        type: "p",
        text: "This is when the calendar gets crowded. From mid May to mid June, 3 fishing trips overlap:",
      },
      {
        type: "ul",
        items: [
          "Spring Chinook, mid March to mid June. April and May are the peak. Trips fish the [Willamette, Clackamas, Sandy, McKenzie or Rogue](/spring-chinook), whichever suits your dates. ODFW, the state fish and wildlife agency, forecasts [about 75,000 adult Willamette spring Chinook](https://myodfw.com/node/2094) for 2027. About 58,000 of those should be hatchery fish, up from a forecast of 32,000 a year earlier.",
          "Sturgeon, May to July. You fish from an anchored boat on the Columbia River, and most of it is catch and release. See [what a sturgeon trip looks like](/articles/columbia-river-sturgeon-fishing-trip).",
          "American shad, mid May to mid June. This is the shortest season, at about 4 weeks. Our [shad run guide](/articles/columbia-river-shad-run) covers the gear and the timing.",
        ],
      },
      {
        type: "p",
        text: "The trip calendar on [our homepage](/) also marks July as the peak for summer Chinook. That run has no trip page of its own, so call to ask what is open.",
      },
      {
        type: "h2",
        text: "August to October: fall Chinook and coho",
      },
      {
        type: "p",
        text: "[Fall Chinook trips](/fall-chinook) run from August to October, with the best of it from late August on. Ryan fishes the Columbia plus the Rogue, Umpqua, Wilson, Trask, Nestucca and Nehalem. He picks the water that is fishing best on your dates.",
      },
      {
        type: "p",
        text: "September dates fill first. If you only have 1 weekend for salmon this year, book this one early. Our homepage calendar puts the coho peak in September and October, so the 2 runs overlap. Not sure which salmon season suits you? Read [spring vs. fall Chinook](/articles/spring-vs-fall-chinook-oregon).",
      },
      {
        type: "h2",
        text: "November and December: the gap, then steelhead and crab",
      },
      {
        type: "p",
        text: "November is the quiet month. None of the 5 fishing trips with set seasons runs then, and ocean crabbing is closed. [Ryan's own calendar](/articles/columbia-river-fishing-report-october) still rates coho as good in November, so ask if that is your only free time.",
      },
      {
        type: "p",
        text: "In December, steelhead trips start again and the ocean reopens for crab. [Dungeness crab trips](/dungeness-crab) have no fixed season on our site, because the state sets the windows. Call to confirm your date.",
      },
      {
        type: "h2",
        text: "Closures to plan around in 2027",
      },
      {
        type: "p",
        text: "A closure can shut a stretch of water while the rest of the season stays open. These are the ones that touch our trips:",
      },
      {
        type: "ul",
        items: [
          "April 1 to May 15, shad. The Columbia is [closed to shad fishing](https://www.eregulations.com/oregon/fishing/columbia-river-zone) from the Buoy 10 line, at the river mouth, up to Bonneville Dam.",
          "May 1 to August 31, sturgeon sanctuaries. Sturgeon fishing is [closed in the spawning sanctuaries below the dams](https://myodfw.com/node/2098). Catch and release stays open on the rest of the main river.",
          "October 16 to November 30, crab. [Ocean crabbing is closed](https://myodfw.com/articles/how-crab). Bays, beaches and piers stay open all year unless a toxin closure applies.",
        ],
      },
      {
        type: "img",
        src: "/articles/oregon-fishing-calendar-2027/closures.webp",
        alt: "Oregon closure dates: shad April 1 to May 15, sturgeon sanctuaries May 1 to August 31 and ocean crab October 16 to November 30",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "p",
        text: "Columbia River salmon dates come later. Oregon and Washington set them during the year. For 2026, the [first spring Chinook dates](https://myodfw.com/news/initial-columbia-river-spring-chinook-seasons-set-sturgeon-retention-days-added-dalles-pool) were set on February 19, and more days could be added as the run came in. Check the current rules again close to your trip.",
      },
      {
        type: "h2",
        text: "Sort your 2027 license first",
      },
      {
        type: "p",
        text: "An Oregon resident's annual angling license [expires on December 31](https://apps.oregon.gov/SOS/LicenseDirectory/LicenseDetail/988). A 2026 license will not cover a January 2027 trip. What you need depends on the fish:",
      },
      {
        type: "ul",
        items: [
          "Salmon, steelhead and sturgeon. You need an angling license and a [Combined Angling Tag](https://www.eregulations.com/oregon/fishing/license-information) at any age. On the Columbia and the rivers that feed it, add a Columbia River Basin Endorsement. Any winter steelhead fishing on the Rogue or the south coast also needs a [Rogue-South Coast Steelhead Validation](https://myodfw.com/articles/rogue-south-coast-steelhead-validation).",
          "Shad. Guests 12 and older need an angling license. A day spent only on shad needs no tag or endorsement.",
          "Crab. Guests 12 and older need a shellfish license.",
        ],
      },
      {
        type: "img",
        src: "/articles/oregon-fishing-calendar-2027/license-by-trip.webp",
        alt: "Table of the Oregon license, tag and endorsement needed for salmon, steelhead, sturgeon, shad and crab trips",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "p",
        text: "Ages 12 to 17 can use the [$10 Youth License](https://www.eregulations.com/oregon/fishing/license-tag-permit-fees), which covers angling, shellfish and the endorsement but not the tag. Children 11 and under need no license for shad or crab. For salmon, steelhead or sturgeon, they need a [free Youth Angling License and a paid tag](https://www.dfw.state.or.us/resources/licenses_regs/youth.asp). On the Columbia they also need the endorsement, which is [free for them on request](https://www.eregulations.com/oregon/fishing/columbia-river-basin-endorsement). If you hold a Washington license, read [which license works on the Columbia](/articles/oregon-washington-fishing-license-columbia-river).",
      },
      {
        type: "h2",
        text: "Match the month to your group",
      },
      {
        type: "p",
        text: "If your dates are flexible, choose by the people coming along:",
      },
      {
        type: "ul",
        items: [
          "Kids or first-timers. Shad is the trip we recommend most. [Crab is good for kids too](/articles/dungeness-crab-charter-good-for-kids), because pulling pots keeps them busy.",
          "Only 1 salmon trip. Choose fall Chinook, and aim for September.",
          "Salmon for the table. Choose spring Chinook. They carry more fat because they enter fresh water months before they spawn.",
          "A hard fight. Choose sturgeon, the hardest pull in the river.",
          "A challenge. Choose winter steelhead, the most technical trip we run.",
        ],
      },
      {
        type: "img",
        src: "/articles/oregon-fishing-calendar-2027/which-trip-fits.webp",
        alt: "Cards matching 6 Catching Chrome trips to different types of guest, from shad for first-timers to winter steelhead for a technical challenge",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "h2",
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the best month to go fishing in Oregon?",
            a: "It depends on the fish. September is the pick for fall Chinook, and April and May are the peak for spring Chinook. From mid May to mid June you have the most trips to choose from.",
          },
          {
            q: "What can you fish for in Oregon in January?",
            a: "With Catching Chrome, winter steelhead is the main January trip. The ocean crab season is also open in January, unless a toxin closure applies. Call to check crab dates.",
          },
          {
            q: "How far ahead should I book a 2027 trip?",
            a: "There is no set lead time, but the calendar fills fast during peak salmon and steelhead runs. A $50 per person deposit holds your date. Read the booking terms on our pricing page for the cancellation rules before you book.",
          },
          {
            q: "What if the weather cancels my trip?",
            a: "If the captain cancels for weather, river safety or another unforeseen event, you get a full refund or a new date.",
          },
        ],
      },
      {
        type: "h2",
        text: "Pick your 2027 dates",
      },
      {
        type: "p",
        text: "Catching Chrome Guide Service launches from the Portland area, St. Helens, Rainier and Hood River, and from Garibaldi on the coast. [Compare the trips](/excursions), [check the current prices](/pricing) and use our [packing checklist](/articles/what-to-bring-guided-fishing-trip-oregon) when the day gets close. Then send your dates and group size through the [contact page](/contact), or call Captain Ryan at (503) 936-9090.",
      },
    ],
  },
  {
    slug: "group-fishing-trip-cost-oregon",
    title: "Group Fishing Trip Cost in Oregon: What to Budget",
    seoTitle: "Group Fishing Trip Cost in Oregon | Catching Chrome",
    metaDescription: "What does a group fishing trip cost in Oregon? See the total for 2, 3 or 4 people, trip by trip, plus the deposit, licenses and what is due on the day.",
    excerpt: "What a group fishing trip in Oregon costs for 2, 3 or 4 people, trip by trip, with the deposit, the licenses each guest needs and what is due on the day.",
    category: "Trip Prep",
    date: "2026-12-29",
    readMins: 5,
    image: "/Gallery/opt/20230829_122220-scaled-full.webp",
    imageAlt: "4 anglers holding salmon beside a Catching Chrome River Wild sled on the Columbia River shore",
    body: [
      {
        type: "p",
        text: "You have 3 friends who want to go fishing, or a family that finally agreed on a weekend. Then somebody asks what it will cost, and all you have is a per person rate. Does that cover the gear? What about licenses? How much do you pay now?",
      },
      {
        type: "p",
        text: "Group fishing trip cost in Oregon depends on the trip you pick, how many people come and which licenses they need. This guide adds it up for 2, 3 and 4 people, using the rates on our [pricing page](/pricing). We checked these trip prices on December 29, 2026.",
      },
      {
        type: "img",
        src: "/articles/group-fishing-trip-cost-oregon/cover.webp",
        alt: "Cover graphic for a guide to group fishing trip cost in Oregon, with 4 anglers in a boat and the Catching Chrome logo",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "h2",
        text: "What a group fishing trip costs in Oregon, trip by trip",
      },
      {
        type: "p",
        text: "Catching Chrome charges per person on every trip except shad. Multiply the rate by your headcount and you have the trip price.",
      },
      {
        type: "img",
        src: "/articles/group-fishing-trip-cost-oregon/price-table.webp",
        alt: "Table of group fishing trip prices in Oregon for 2, 3 and 4 people, covering salmon, winter steelhead, sturgeon and Dungeness crab",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "ul",
        items: [
          "Half day salmon, $150 per person. That is $300 for 2 people, $450 for 3 and $600 for 4. You can book it for [spring Chinook](/spring-chinook) or [fall Chinook](/fall-chinook). Not sure which suits you? Read [spring vs. fall Chinook](/articles/spring-vs-fall-chinook-oregon).",
          "Full day salmon, $250 per person. That is $500 for 2 people, $750 for 3 and $1,000 for 4.",
          "Winter steelhead or sturgeon, $250 per person. The totals match a full day of salmon. Our pages list no half day rate for [steelhead](/winter-steelhead) or [sturgeon](/sturgeon).",
          "Dungeness crab, from $150 per person. Budget at least $300 for 2 people, $450 for 3 or $600 for 4. \"From\" means the price can be higher, so ask for the exact figure for your [crab trip](/dungeness-crab).",
          "American shad, quoted per group. Call with your headcount and we will quote your [shad trip](/american-shad).",
        ],
      },
      {
        type: "p",
        text: "The pricing page does not list a group discount or a child rate. Budget the full rate for everyone, then ask when you call.",
      },
      {
        type: "h2",
        text: "What the rate covers",
      },
      {
        type: "p",
        text: "Every trip comes with rods, reels, tackle, bait and safety gear, plus a licensed, insured captain. Your catch is cleaned, filleted and bagged.",
      },
      {
        type: "p",
        text: "You bring your own food, drinks and clothes for the weather. Our [packing checklist](/articles/what-to-bring-guided-fishing-trip-oregon) covers the rest. If someone in the group is not sure a guide is worth the money, send them [when to hire a guide and when to skip it](/articles/is-a-fishing-guide-worth-it).",
      },
      {
        type: "h2",
        text: "How many people fit in 1 boat",
      },
      {
        type: "p",
        text: "Check the seats before you invite anyone else. We run [2 boats](/). The 22-foot River Wild Sled fishes up to 4 anglers. The 18-foot Clackacraft is a drift boat that seats 3.",
      },
      {
        type: "img",
        src: "/articles/group-fishing-trip-cost-oregon/boats.webp",
        alt: "Drawing of 2 Oregon guide boats: a 22-foot sled for up to 4 anglers and an 18-foot Clackacraft drift boat for groups of 3",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "p",
        text: "This matters most for a group of 4. The drift boat is our pick for winter steelhead, fall Chinook and coho salmon on smaller rivers, and it will not seat all of you. Ask which boat you would be in before you pay the deposit.",
      },
      {
        type: "p",
        text: "With 5 or more people, the group can be split across boats. We do not publish a price for that, so get a quote for your exact headcount. If the trip is for work, read [how to book a company fishing trip](/articles/how-to-book-company-fishing-trip-oregon) instead.",
      },
      {
        type: "h2",
        text: "The $50 deposit and what is due on the day",
      },
      {
        type: "p",
        text: "A $50 per person deposit holds your date. The rest is due on the day of the trip. For 4 people on a full day of salmon, that means $200 at booking and $800 on the day. On a half day, it is $200 and then $400.",
      },
      {
        type: "img",
        src: "/articles/group-fishing-trip-cost-oregon/deposit-balance.webp",
        alt: "Bar chart of the deposit and balance for a $250 per person fishing trip: $100 and $400 for 2 people, $150 and $600 for 3, $200 and $800 for 4",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "p",
        text: "Under our booking terms, cancel 14 or more days ahead and you get a full refund or a new date. Cancel later than that and you lose the deposit, which is $200 for a group of 4.",
      },
      {
        type: "p",
        text: "If the captain cancels for weather, river safety or another unforeseen event, you get a full refund or a new date. The [booking terms](/pricing) do not say what happens when only 1 person drops out, so ask before you book.",
      },
      {
        type: "h2",
        text: "Add licenses to your group budget",
      },
      {
        type: "p",
        text: "Fishing licenses are not part of the trip price. What each guest needs depends on their age and the fish. These prices come from the [ODFW fee schedule](https://myodfw.com/sites/default/files/2025-11/Rec_License_Fee_Schedule.pdf). ODFW is the state fish and wildlife agency, and its next listed increase is in 2028. You can buy licenses [online through ODFW](https://myodfw.com/articles/how-buy-fishing-license) or from a licensed vendor.",
      },
      {
        type: "ul",
        items: [
          "Adults, 1 day: $29. This license covers fishing and shellfish. Oregon residents and visitors pay the same. Daily licenses [include the Combined Angling Tag](https://www.eregulations.com/oregon/fishing/license-information), which you need for salmon, steelhead and sturgeon.",
          "Ages 12 to 17: $10. The Youth License covers fishing and shellfish. Add a $5 tag for salmon, steelhead or sturgeon.",
          "Ages 11 and under: $0 for shad or crab. For salmon, steelhead or sturgeon, they need a [free Youth Angling License and a tag](https://www.dfw.state.or.us/resources/licenses_regs/youth.asp). The tag is $5.",
          "On the Columbia and rivers that feed it: $1 more per adult. That is the daily price of the [Columbia River Basin Endorsement](https://myodfw.com/articles/who-needs-columbia-river-basin-endorsement), an add-on to the license. You need it for salmon, steelhead or sturgeon there. It is free for youth license holders, but they have to ask for it.",
        ],
      },
      {
        type: "p",
        text: "Only going crabbing? A [shellfish license](https://www.eregulations.com/oregon/fishing/license-tag-permit-fees) costs less than $29. It is $13 a year for Oregon adults and $25 for 3 days for visitors.",
      },
      {
        type: "p",
        text: "Winter steelhead on the Rogue or the south coast also takes a [steelhead validation](https://myodfw.com/articles/rogue-south-coast-steelhead-validation). To add it to a 1 day license, you need a full ODFW account, not guest checkout. If anyone holds a Washington license, check [which license works on the Columbia](/articles/oregon-washington-fishing-license-columbia-river).",
      },
      {
        type: "h2",
        text: "An example budget for a family of 4",
      },
      {
        type: "p",
        text: "Take 2 adults, a 14 year old and a 10 year old on a half day salmon trip. The family is made up, but the rates are the published ones. We priced the licenses for the Columbia and the rivers that feed it.",
      },
      {
        type: "img",
        src: "/articles/group-fishing-trip-cost-oregon/family-budget.webp",
        alt: "Example budget for a family of 4 on a half day Oregon salmon trip: $600 for the trip plus $80 for licenses and tags, $680 in total",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "ul",
        items: [
          "Trip: 4 people at $150 is $600.",
          "Adults: 2 licenses at $29 plus 2 endorsements at $1 is $60.",
          "Age 14: a $10 Youth License plus a $5 tag is $15.",
          "Age 10: a free youth license plus a $5 tag is $5.",
        ],
      },
      {
        type: "p",
        text: "The total is $680. They pay $200 at booking, $80 for licenses before the trip and $400 on the day. Food, travel and a tip are extra.",
      },
      {
        type: "h2",
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is it cheaper per person if we bring more people?",
            a: "Not on the published rates. Salmon, steelhead and sturgeon cost the same per person for 2 people or 4. Shad is quoted per group, so ask how the price changes with your headcount.",
          },
          {
            q: "How much should you tip a fishing guide?",
            a: "It is up to you, and our pricing page does not set an amount. [Orvis](https://www.orvis.com/gratuity-guidelines-for-fishing-guides-and-staff.html), the fishing retailer, suggests about 20% for good service. On a $600 trip that is $120.",
          },
          {
            q: "Do we have to pay for the whole trip up front?",
            a: "No. You pay $50 per person to hold the date and the balance on the day. We take cash, major credit and debit cards, Venmo and Zelle.",
          },
          {
            q: "Which trip costs the least for a family?",
            a: "Half day salmon, at $150 per person, and crab, from $150 per person, have the lowest listed rates. Crab can also cost less in licenses, because guests 11 and under need none. See [whether a crab charter is good for kids](/articles/dungeness-crab-charter-good-for-kids).",
          },
        ],
      },
      {
        type: "h2",
        text: "Get a price for your group",
      },
      {
        type: "p",
        text: "Our [2027 fishing calendar](/articles/oregon-fishing-calendar-2027) shows what runs in each month. Send your headcount, everyone's ages and your dates through the [contact page](/contact), and we will get back to you within 24 hours.",
      },
      {
        type: "p",
        text: "Catching Chrome Guide Service launches from the Portland area, St. Helens, Rainier and Hood River, and from Garibaldi on the coast. Compare [our trips](/excursions), check the [current prices](/pricing), or call Captain Ryan at (503) 936-9090.",
      },
    ],
  },
  {
    slug: "best-oregon-rivers-winter-steelhead",
    title: "Best Oregon Rivers for Winter Steelhead, Compared",
    seoTitle: "Best Oregon Rivers for Winter Steelhead | Catching Chrome",
    metaDescription: "Wilson, Trask, Nestucca or Nehalem? Compare the best Oregon rivers for winter steelhead by size, access and timing, then pick the right one for your trip.",
    excerpt: "Wilson, Trask, Nestucca or Nehalem? Compare 4 north coast rivers for winter steelhead by hatchery fish, best month and access, then pick yours.",
    category: "Steelhead",
    date: "2026-12-31",
    readMins: 7,
    image: "/Gallery/opt/FullSizeRender-full.webp",
    imageAlt: "A man holding a winter steelhead beside a drift boat on a moody river",
    body: [
      {
        type: "p",
        text: "You have 1 free weekend this winter and you want to spend it on a steelhead. Then you open the map. The Wilson, the Trask, the Nestucca and the Nehalem all run out of the Coast Range to the north coast. Which one do you drive to?",
      },
      {
        type: "p",
        text: "The best Oregon rivers for winter steelhead depend on 2 things: whether you want to take a fish home, and how much rain has just fallen. This guide compares all 4 using records from the Oregon Department of Fish and Wildlife (ODFW). We checked the [2027 fishing rules](https://www.eregulations.com/oregon/fishing/northwest-zone) on December 31, 2026.",
      },
      {
        type: "img",
        src: "/articles/best-oregon-rivers-winter-steelhead/cover.webp",
        alt: "Cover graphic for a guide to the best Oregon rivers for winter steelhead, with a drift boat in the rain and the Catching Chrome logo",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "h2",
        text: "The best Oregon rivers for winter steelhead, side by side",
      },
      {
        type: "p",
        text: "Start with 1 small fin. The adipose fin sits on the back, close to the tail. Hatchery steelhead have it [clipped before release](https://myodfw.com/articles/north-coast-wild-winter-steelhead-broodstock) so anglers can keep them. If the fin is there, the fish is wild, and on these 4 rivers [it has to go back](https://www.eregulations.com/oregon/fishing/northwest-zone).",
      },
      {
        type: "p",
        text: "So the first question is which rivers get hatchery fish.",
      },
      {
        type: "img",
        src: "/articles/best-oregon-rivers-winter-steelhead/rivers-table.webp",
        alt: "Table comparing the Wilson, Nestucca, Trask, main Nehalem and North Fork Nehalem by hatchery releases, best months and river access",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "ul",
        items: [
          "Wilson River: the easy one to reach. Highway 6 follows it through the Tillamook State Forest, with [plenty of places to fish from the bank](https://myodfw.com/articles/easy-angling-oregon-northwest-zone). ODFW releases hatchery winter steelhead here. It also calls the lower river a good one for new drift boat rowers.",
          "Nestucca River: hatchery fish and a long road beside it. The river runs [53 miles](https://www.fws.gov/rivers/river/nestucca) to Nestucca Bay. Each season, ODFW raises about [140,000 young steelhead](https://myodfw.com/articles/north-coast-wild-winter-steelhead-broodstock) for the Nestucca and Three Rivers, a stream that joins it.",
          "Trask River: go for wild fish. ODFW runs [no hatchery winter steelhead program](https://www.dfw.state.or.us/fish/crp/docs/coastal_multispecies/CMP%20Hatchery%20Program%20Summaries%202014-2024.pdf) on the Trask. Some hatchery fish still turn up, but plan to release what you catch.",
          "Nehalem River: 2 rivers in 1. ODFW calls the main river [mostly a fishery for wild fish](https://myodfw.com/node/89) that come late. The North Fork is different. It gets hatchery steelhead, and they come early.",
        ],
      },
      {
        type: "h2",
        text: "Which month is best on each river",
      },
      {
        type: "p",
        text: "ODFW estimates how many steelhead anglers keep each month. The [2025 numbers](https://www.dfw.state.or.us/resources/fishing/docs/sportcatch/SteelheadByMonthAndWaterbodyCode2025.pdf) show that the rivers do not all peak together.",
      },
      {
        type: "img",
        src: "/articles/best-oregon-rivers-winter-steelhead/harvest-by-month.webp",
        alt: "Bar charts of steelhead kept by month in 2025: the Wilson and Trask peaked in March, the Nestucca in January and the North Fork Nehalem in December",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "ul",
        items: [
          "North Fork Nehalem: December and January. Anglers kept 360 steelhead in December 2025 and 226 in January 2025. In March the count was 69.",
          "Nestucca: January through March. It stayed steady, with 397 kept in January, 349 in February and 341 in March.",
          "Wilson: March. Anglers kept 439 that month. March was also the top month [in 2024](https://www.dfw.state.or.us/resources/fishing/docs/sportcatch/SteelheadByMonthAndWaterbodyCode2024.pdf).",
          "Trask: March. The count was 107, far below the Wilson. That fits a river with no hatchery winter fish of its own.",
        ],
      },
      {
        type: "p",
        text: "Read these numbers with care. They come from [anglers' own reports](https://www.dfw.state.or.us/resources/fishing/sportcatch.asp), and they only count fish that were kept. That helps explain why the main Nehalem below Highway 26 shows just 7 from January through April. Wild fish that were released do not appear. ODFW says wild steelhead on the north coast [peak in February and March](https://myodfw.com/articles/2026-winter-steelhead-roundup).",
      },
      {
        type: "h2",
        text: "Read the rain before you pick a river",
      },
      {
        type: "p",
        text: "The right month does not help if the water is wrong. ODFW says the best fishing comes with [good winter flow and some color](https://myodfw.com/articles/2026-winter-steelhead-roundup) in the water. Avoid low, clear water and high, muddy water. Aim for the time when a river starts to rise, or just after it peaks and begins to drop.",
      },
      {
        type: "img",
        src: "/articles/best-oregon-rivers-winter-steelhead/river-level.webp",
        alt: "Drawing of a river level after a storm, marking the start of the rise and the start of the drop as good times to fish for winter steelhead",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "p",
        text: "Size matters here. ODFW notes that smaller streams [clear more quickly](https://dfw.state.or.us/news/2010/january/010710.asp) than larger ones. The Nehalem drains [855 square miles](https://www.tbnep.org/about-the-bays/). The Wilson drains [about 193 and the Trask about 174](https://catalog.data.gov/dataset/wetted-channel-and-bar-features-for-the-nehalem-river-oregon-in-2005). After a big storm, look at the Wilson and Trask first and leave the main Nehalem until last.",
      },
      {
        type: "h2",
        text: "Boats and bank access",
      },
      {
        type: "p",
        text: "[State boating rules](https://oregon.public.law/rules/oar_250-020-0308) shape how you fish 3 of these rivers. You cannot run a gas motor on the Wilson above the Sollie Smith Bridge ramp, or on the Trask above Highway 101. On the Nestucca above Cloverdale, no motor of any kind is allowed from November 1 to March 31. A drift boat, which you row, fits all 3 rules.",
      },
      {
        type: "p",
        text: "You can also fish without a boat. The Nestucca has [many access points](https://www.blm.gov/visit/search-details/15093/2) along its back country byway. The Trask has [river access at the county campground](https://www.tillamookcounty.gov/1505/Trask-River-County-Campground). On the North Fork Nehalem, the banks at [Nehalem Hatchery](https://myodfw.com/articles/easy-angling-oregon-northwest-zone) are popular, so expect company.",
      },
      {
        type: "h2",
        text: "Which river fits your trip",
      },
      {
        type: "img",
        src: "/articles/best-oregon-rivers-winter-steelhead/which-river.webp",
        alt: "Cards matching Oregon steelhead rivers to 4 goals: taking a fish home, going early, releasing wild fish and fishing after heavy rain",
        width: 1600,
        height: 900,
        graphic: true,
      },
      {
        type: "ul",
        items: [
          "You want a fish for dinner. Try the Wilson or the Nestucca from January to early April.",
          "You can only go in December. Pick the North Fork Nehalem. On the Wilson and Nestucca, hatchery fish [only start to arrive in late December](https://myodfw.com/articles/north-coast-wild-winter-steelhead-broodstock).",
          "You want a wild fish and are happy to release it. Fish the Trask or the main Nehalem in February or March.",
          "It has just rained hard. Check the Wilson and the Trask first.",
        ],
      },
      {
        type: "p",
        text: "On a guided trip, you do not have to choose. Captain Ryan [checks water levels 1 or 2 days before](/articles/oregon-winter-steelhead-fishing-guide) and picks the coastal river that is in shape. Ask him which rivers are likely on your dates. If you have never fished before, he will [usually suggest shad or salmon first](/articles/oregon-fishing-calendar-2027), because steelhead is the most technical trip we run.",
      },
      {
        type: "h2",
        text: "Licenses for these 4 rivers",
      },
      {
        type: "p",
        text: "Every angler needs a [Combined Angling Tag](https://www.eregulations.com/oregon/fishing/license-information) for steelhead, at any age. Anyone 12 or older also needs a fishing license. Daily licenses include the tag. Children 11 and under need a [free Youth Angling License](https://www.dfw.state.or.us/resources/licenses_regs/youth.asp) with their tag. None of these rivers flows into the Columbia, so you do not need the Columbia River Basin Endorsement. A Washington license [does not work on coastal rivers](/articles/oregon-washington-fishing-license-columbia-river).",
      },
      {
        type: "p",
        text: "Rules can change during the season, so check [ODFW's regulation updates](https://myodfw.com/articles/regulation-updates) before you go.",
      },
      {
        type: "h2",
        text: "Frequently asked questions",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the best month for winter steelhead in Oregon?",
            a: "On these north coast rivers, February and March are the best bets. Wild fish peak then, and the Wilson and Nestucca still have hatchery fish. For December, choose the North Fork Nehalem.",
          },
          {
            q: "Can you keep a wild steelhead in Oregon?",
            a: "Not on these 4 rivers. In the Northwest Zone, only [Big Elk Creek and the Salmon River](https://www.eregulations.com/oregon/fishing/northwest-zone) allow it, with a limit of 1 a day and 3 a year. The daily limit is 2 adult salmon or steelhead, and on these rivers the steelhead must be hatchery fish.",
          },
          {
            q: "Do you need a boat to fish the Wilson River?",
            a: "No. ODFW lists [pullouts along Highway 6](https://myodfw.com/articles/easy-angling-oregon-northwest-zone), including Mills Bridge, Kansas Creek Bridge and Fall Creek.",
          },
          {
            q: "What if the river is too high on my trip day?",
            a: "If the captain cancels for weather or river safety, you get a [full refund or a new date](/pricing).",
          },
        ],
      },
      {
        type: "h2",
        text: "Plan your winter steelhead trip",
      },
      {
        type: "p",
        text: "Our [winter steelhead trips](/winter-steelhead) run from December to April and cost [$250 per person](/pricing), with a $50 per person deposit to hold your date. Rods, tackle, bait and safety gear are included. See [what your group will pay](/articles/group-fishing-trip-cost-oregon) and [what to bring](/articles/what-to-bring-guided-fishing-trip-oregon).",
      },
      {
        type: "p",
        text: "Catching Chrome Guide Service launches from the Portland area, St. Helens, Rainier and Hood River, and from Garibaldi on the coast. Send your dates through the [contact page](/contact), or call Captain Ryan at (503) 936-9090.",
      },
    ],
  },
]

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug)
}

export function relatedArticles(slug: string, count = 3): Article[] {
  const current = getArticle(slug)
  const others = ARTICLES.filter((a) => a.slug !== slug)
  // Same-category first, then the rest in list order.
  others.sort(
    (a, b) =>
      Number(b.category === current?.category) -
      Number(a.category === current?.category),
  )
  return others.slice(0, count)
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}
