# Changelog — Altitude Yoga website

Human release versions, newest first. The first `## x.y` heading below is the version the
live site shows in every page footer, next to when that version was last updated (Eastern
time). Publishing fills both in (`.github/stamp-version.sh`); a page opened from your own
computer says "Local preview · not published" instead.

Bump the minor (1.x) for content and design changes, the major for a new site structure.
Add the entry in the same commit as the change.

## 1.27 — Vinyasa becomes Altitude Flow
- The Vinyasa class is now named Altitude Flow on the home page class card, Plan Your Visit class list, class finder results, search and social descriptions, and the source copy file. The home page card uses the first sentence of the new description.

## 1.26 — Fonts match Align
- Headings use IvyPresto Display and all other text uses Neue Haas Grotesk, from the same Adobe Fonts
  kit as the Align site. Large headline letter spacing is slightly looser to suit the new font.

## 1.25 — Gift cards move to Pricing
- Home page: the holiday gift card section ("This Year, Gift Yoga") is removed now that the holidays are over.
- Pricing page: new "Give the gift of yoga" section before the closing "Ready to find your fit?" band, with a
  "Buy a gift card" button that opens the gift card checkout (https://shop.altitude.yoga/checkout/altitude/gift).

## 1.24 — Centerline class
- Home page class cards and Plan Your Visit class list: add Centerline, the studio's fusion of mat Pilates and vinyasa yoga. The home page card uses a shorter description.

## 1.23 — Click tracking on
- Google Analytics is now recording visits and booking, membership, intro offer, call and directions clicks.

## 1.22 — Booking link fix, search setup, click tracking
- Each "Become a member" button now opens that membership's own purchase page.
- "Book now" now opens Altitude's own Mindbody page. The old link sent computers to Mindbody's general
  homepage and asked phones to install the app.
- Search: sitemap, robots.txt, preferred-address tags, link previews, and fuller business details.
- Click tracking for Google Analytics (`03-build/assets/analytics.js`), off until the measurement ID
  is filled in.

## 1.21 — Packages are not shared between studios
- Pricing page FAQ: "If I buy a package at Align or Altitude, are they linked?" now says no. Drop-ins
  and class packs can only be used at the studio where they were bought; the Altitude & Align Silver
  and Gold memberships cover both studios. The old answer wrongly said packages carry over.

## 1.20 — Intro offer stays easy to find
- Home page: the intro offer section (same as Pricing) now sits after the class temperatures, before
  Plan Your Visit.
- Home page: a small "New here? 2 weeks unlimited $49" button in the bottom corner that goes
  straight to the intro offer checkout. It shows once the popup is closed (or right away for visitors
  who already closed it), stays on the page, and hides while the popup is open or while the offer
  section is on screen.

## 1.19 — Intro offer popup
- New popup on the home page for the new student intro offer: "Two Weeks Unlimited", $49, with a
  "Claim the offer" button that opens the Mindbody checkout
  (https://go.mindbodyonline.com/book/app/pricing/bus_11kYocSnjfBhZtcLdB/po_11kYocSnjfBhZPdSLJ).
- The $49 price is set large with a "Just $3.50 a day" tag centered beside it.
- The same offer appears as a section, not a popup, on Pricing (under the top photo) and Plan Your
  Visit (under the photo row).
- The popup opens right after the home page loads, centered over the dimmed page on computers and
  phones (on phones the photo sits on top). It does not appear on other pages. Closing it hides it for 14 days; tapping the offer
  hides it for 60. Add ?intro to the home page address to see it again.

## 1.18 — Updates show up right away on phones
- Each publish gives the stylesheet and scripts a new address, so phones and browsers load the new
  design instead of a saved copy of the old one (the gift card section showed unstyled on a phone
  right after 1.17 went live).

## 1.17 — Holiday gift cards on the home page
- New "This Year, Gift Yoga" section right under the banner photo, styled after the studio's Instagram post: a
  stamp-framed class photo with the Altitude Yoga wordmark, a gold "Shop local · Zebulon NC" seal,
  and a "Buy a gift card" button that opens the gift card checkout
  (https://shop.altitude.yoga/checkout/altitude/gift). Copy: "The easiest gift on your list", who
  to gift it to, and a note that checkout takes two minutes.

## 1.16 — Class cards reordered, new Pricing photo
- Home page class cards now run Vinyasa, Power, Climb & Descend, Yoga Sculpt, Descend Yin, Aero: Mat
  Pilates, so photos of the same people (Power and Descend Yin; Yoga Sculpt and Aero) no longer sit
  side by side.
- Pricing page top photo: a student in a low lunge with hands at heart, instead
  of the splits assist.
  The photo frame is taller on wide screens so her whole pose shows.

## 1.15 — Class photos on the home page
- Home page class cards: the six "Class photos coming soon" placeholders are replaced with the
  studio's edited class photos, each matched to its class (Vinyasa: assisted three-legged dog;
  Power: warrior II with an assist; Descend Yin: seated forward fold; Climb & Descend: class in supine stretches on the floor;
  Yoga Sculpt: lunge with dumbbells; Aero: Mat Pilates: side plank with a leg lift).
- About page photo strip: arm balance, assisted splits, and wheel pose instead of the prop
  shelves, mirrors, and door knob.
- Plan Your Visit photo strip: the photos on either side of the lockers are now the class in
  downward dog and a reverse warrior assist.
- Pricing page top photo: a teacher assisting a student in the splits instead of the empty brick
  wall and doors.
- Unused photos removed (Lift class, prop shelves, arched mirrors, door knob, brick wall and doors).

## 1.14 — Pricing page and quiz match today's studio
- Pricing page: the search description names the current memberships (Altitude Unlimited, Align &
  Altitude Silver and Gold) instead of Reformer 8 and All-Access VIP.
- Members App list: adds booking in the app; "Low-spot alerts" becomes "Spots left" (what the
  app shows on the schedule); "Guest passes" becomes "Bring a guest"; "Seasonal
  challenges" becomes the monthly Studio Flight.
- FAQ: cancelling a membership says the Mindbody app or website, so it isn't read as the Members
  App; membership benefits say guest passes and 5–15% off Manduka instead of buddy passes.
- Class quiz: "See the schedule" went to class descriptions. It is now "Book a class" and opens
  the live Mindbody schedule in a new tab.
- Source copy in 01-content (FAQ, Policies, Website Info) brought in line with the live site:
  month-to-month memberships cancelled in Mindbody, no freeze, late arrivals not admitted, $15
  member no-show, current tier names, guest passes, and Carolyn's bio removed.

## 1.13 — Studio email and phone shown in full
- Home page footer, Contact column: "Email the studio" and "Call the studio" now read
  info@altitude.yoga and (919) 283-1236. They still open an email or a call when tapped.

## 1.12 — Instagram and Facebook links
- Footer: Instagram (https://www.instagram.com/altitude_yoga_nc/) and Facebook (https://www.facebook.com/share/1F29ZhQ2dJ/) open in a new tab. The home page's "Follow" column
  had a placeholder Instagram link and no Facebook; every other page's footer now has both too.

## 1.11 — Teachers on the About page
- The top menu no longer has a Teachers link, on desktop or in the phone menu. Every teacher, with
  photo and bio, is in the "Meet the teachers" section of the About page.
- The old teachers.html address forwards to that section, so existing links still work.

## 1.10 — Bios expand in place, same header on every page
- Teachers: Read more continues the same paragraph in the same type and case. The full bio is no longer repeated underneath in capitals.
- Every page header, desktop and mobile, uses the same links: Home, About, Teachers, Classes, Pricing, Plan your visit, and Shop.

## 1.9 — Jessica's teacher bio
- Teachers: Jessica's card uses her supplied bio in place of "Bio coming soon." The same
  wording is in `01-content/Copy/Altitude Website Info.txt`, which the teacher list is copied from.

## 1.8 — Teachers link on the home page
- The home page header (desktop and mobile menu) has a "Teachers" link to the teachers page.

## 1.7 — Live Mindbody booking link
- Every "Book now" and "Book a class" button, and the three "Become a member" buttons on
  Pricing, open the studio's live Mindbody booking site (https://get.mndbdy.ly/mBLZj3Mfx7b) in a
  new tab instead of Mindbody Explore. "Ask about membership" still goes to the booking section.

## 1.6 — Members App screenshots
- Pricing: the Altitude Members App section shows three real screenshots (home, schedule, and
  Fly with Friends) in place of the "App screenshot coming soon" placeholders.

## 1.5 — Drop-in expiration shown
- Pricing and More pricing options: the drop-in line reads "One class · 30-day expiration",
  matching the 5-pack and 10-pack lines.

## 1.4 — No membership freeze question
- Pricing: the "What if I'm going on vacation or need a break?" question (membership freeze)
  is gone from the membership FAQ.

## 1.3 — Booking opens Mindbody Explore
- Every "Book now" and "Book a class" button opens https://www.mindbodyonline.com/explore
  instead of the Mindbody home page, until the studio's own booking page address is ready.

## 1.2 — Real booking and contact links
- Every "Book now" and "Book a class" button opens Mindbody (https://www.mindbodyonline.com) in
  a new tab, until the studio's own Mindbody booking page address is ready.
- Footer contact: info@altitude.yoga and 1-919-283-1236 replace the placeholder email and phone.

## 1.1 — Updated classes, policies, and memberships
- Class lineup: "Yin Descent" is now Descend Yin, and Lift is replaced by Aero: Mat Pilates
  (class cards, Plan your visit, and the class quiz). Class descriptions match the studio copy.
- New "Choose your temperature" section on the home page: unheated, warm, and thermal rooms.
- Memberships are month-to-month and renew automatically, cancelled through Mindbody; every
  membership includes the Altitude Members App, with a new section describing it.
- FAQ: new phone policy and late arrival policy, and an updated cancellation and no-show policy.
- New home page hero and studio photos; class cards and teachers without headshots show
  "coming soon" instead of placeholder photos. Carolyn is removed from the teacher list.

## 1.0 — Numbered releases start
- Every page footer shows the site version and when it was last updated, in Eastern time,
  so anyone can tell which version of the site they are looking at.
- Includes everything published as of 2026-10-25: Wesley's Altitude Yoga project as the
  baseline, the new studio photos, and the Meet our Team page.
