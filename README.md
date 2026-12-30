# Shoreline Vision and Mobility Services — website (v1)

A static, dependency-free website for **Shoreline Vision and Mobility Services**, a specialist Sensory
Rehabilitation & Accessibility Consultancy based near Wem, Shropshire. No build
step, no framework, no external fonts/services — plain HTML, CSS and a little
vanilla JavaScript, so it runs entirely locally.

## Running it locally

Easiest option — just open a page in a browser:

```
open index.html
```

(or double-click `index.html` in Finder).

If you'd prefer to serve it over `http://` (closer to production, and needed
if you later add features that don't like `file://`), from this folder run:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## What's included

```
Shoreline/
├── index.html              Home
├── for-individuals.html    For Individuals & Families
├── for-organisations.html  For Organisations & Professionals
├── services.html           Full service detail + fees
├── about.html               Practitioner bio & philosophy
├── contact.html             Contact form + accessibility statement
├── privacy.html             Draft Privacy Notice (needs real specifics — see below)
├── css/styles.css           Shared design system
├── js/main.js                Nav, text size / contrast controls, form validation
└── README.md
```

Every page shares the same header (utility bar + navigation), footer and
design system, so updating `css/styles.css` or `js/main.js` updates the whole
site.

## Design decisions

- **No stock photography.** Rather than risk generic/stereotypical disability
  imagery, the site uses a restrained abstract mark (two overlapping soft
  circles — suggesting connection and overlap between senses, people and
  organisations) plus simple line icons. This keeps the tone premium and
  avoids the "sad stock photo" problem entirely. Real photography (following
  the brief's guidance — everyday independence, not sadness or medical
  imagery) can be added later; the layout has natural places for it (hero,
  "why Shoreline Vision and Mobility Services", organisations section).
- **Colour palette:** warm cream background, deep teal-green as the primary
  brand colour (credibility, calm), warm terracotta as a sparing accent
  (used only for highlights, links and calls to action — never as the sole
  way information is conveyed). All text/background combinations were chosen
  to clear WCAG AA contrast (most exceed it).
- **Typography:** a warm serif (system font stack: Iowan Old Style / Palatino
  / Georgia fallback) for headings paired with a clean system sans-serif for
  body text. No web fonts are loaded, so the site never depends on a network
  connection and never suffers flash-of-invisible-text.
- **Structure:** six clearly separated core pages rather than one long
  homepage, matching the brief's navigation. Pricing is deliberately *not* a
  standalone nav item — it appears as a short, honest section on the
  individuals/organisations/services pages instead of a prominent price
  list, per the brief.
- **No invented content.** No qualifications, testimonials, statistics,
  accreditations, client names or outcome claims have been added anywhere.
  Every piece of unconfirmed information is wrapped in a visible
  `[PLACEHOLDER]`-style tag (dashed border, distinct colour) so it's obvious
  at a glance — both visually and to screen readers — what still needs your
  input.
- **Legal positioning:** the Advocacy & Practical Guidance sections and the
  footer both explicitly state that Shoreline Vision and Mobility Services is not a regulated law
  firm and does not provide regulated legal advice, per the brief.

## Accessibility features built in

- Skip-to-content link, semantic landmarks (`header`, `nav`, `main`,
  `footer`), one `<h1>` per page, logical heading order throughout.
- Visible, high-contrast focus outlines on every interactive element
  (not just default browser styling).
- Fully keyboard-operable navigation, including a real disclosure-button
  mobile menu (`aria-expanded`, closes on <kbd>Esc</kbd>, returns focus).
- **Text size control** (A / A+ / A++) and a **high-contrast mode**, both in
  the utility bar on every page, both persisted via `localStorage` and both
  implemented with plain CSS custom properties — no layout breakage.
- Large touch targets (≥ 44×44px) throughout, generous spacing, for
  smartphone screen-reader users (VoiceOver/TalkBack).
- Accessible contact form: native `required`/`type="email"` validation
  (not just visible "(required)" text), `aria-invalid` kept explicit and
  in sync on every field, an error summary (`role="alert"`, focused on
  submission, with links that jump to each affected field), inline
  messages linked via `aria-describedby` that explain how to fix the
  problem rather than just saying "invalid", a disabled/`aria-busy` state
  while sending (blocking accidental duplicate submissions), a distinct
  accessible message for server/network failures that preserves
  everything already typed, and a `role="status"` confirmation on genuine
  success. See **Contact form delivery** below — the form is fully built
  but needs a real endpoint connected before it can actually deliver a
  message.
- Native `<details>`/`<summary>` for FAQs — no custom/inaccessible
  accordion JavaScript required.
- Respects `prefers-reduced-motion`; nothing autoplays; no carousels.
- No information is conveyed by colour alone (icons/text always pair with
  colour cues); body text sizes are never tiny or low-contrast grey.
- Fluid type via `clamp()` and a fully relative layout: tested to remain
  usable and non-overlapping at 200%+ browser zoom combined with the
  largest text-size setting (see **Known limitations** below for the one
  documented exception).
- UK English throughout; person-centred, non-patronising language,
  following the tone-of-voice guidance in the brief.

This is a first iteration. It's a solid accessible baseline, not a
substitute for testing with real screen reader/switch/magnification users
and an accessibility audit before launch. **See
[ACCESSIBILITY-TESTING.md](ACCESSIBILITY-TESTING.md) for a step-by-step
manual test script covering VoiceOver (macOS/iOS), NVDA (Windows) and
TalkBack (Android) — real screen-reader testing hasn't been done yet and
that document is the checklist for it, with notes on what's already been
verified via the browser accessibility tree versus what still needs a
human tester.**

## Known limitations

**Reflow at extreme, compounded zoom + enlarged text (documented, left as-is).**
Reflow was tested against the WCAG 1.4.10 technique of shrinking the
effective viewport rather than driving a browser's actual zoom control, at
the largest text-size setting (A++) throughout:

- A 1280px window zoomed to 200% (640px effective) and 400% (320px
  effective) — the standard reflow test — has zero horizontal overflow.
- An additional 188px stress case (a 375px phone zoomed a further 200%) —
  also zero horizontal overflow, including the mobile menu, utility bar
  controls, cards, panels and every button.

At one further, compounded step — a 375px phone zoomed a further **400%**
(94px effective) — `.card`/`.panel` elements still overflow narrowly.
Root cause: their padding (`var(--space-6)`, 2rem) is 40px per side at
A++ text size, and padding doesn't shrink the way content does — it's a
hard floor on the box's minimum width regardless of `min-width: 0`. The
grid track available at 94px is narrower than that floor.

This is a known, intentional limitation rather than an oversight: fixing
it would mean making spacing itself responsive (e.g.
`padding: clamp(1rem, 4vw, 2rem)`), which is a different, broader change
than the reflow fix applied here, and has been deliberately deferred
rather than made. Every width and combination realistically reachable by
zooming a browser window or a phone on its own — including the required
320px/400%-zoom case and the 188px stress case — is unaffected.

## Still needed from you (all clearly marked `[PLACEHOLDER]` in the pages)

**Contact details** (appears in the utility bar area is not shown, but in
every page footer + contact page):
- Telephone number
- Confirmation of session locations (home visits / community / remote)

**About page — practitioner details** (nothing has been invented):
- Practitioner's name
- Vision Rehabilitation Specialist qualification (title/awarding body)
- Deafblind specialist qualifications/training
- Professional memberships
- Relevant registrations
- Years of experience
- How the law degree fits in (already worded carefully so it can't be
  mistaken for a legal qualification to practise)
- Previous roles
- A short personal/professional introduction

**Pricing:** the `from £XX` / `from £XXX` figures on the individuals,
organisations and services pages are structural placeholders only — replace
with real figures (or remove the specific figures and keep the "tailored
pricing" framing) before launch.

**Contact form delivery (connected to Formspree, `https://formspree.io/f/xyejvkyk`, delivering to hello@):** the form is fully built — validation, error handling,
busy state, success/failure messaging — and posts to a configurable
endpoint using the same JSON API that Formspree and equivalent services
use. But `FORM_ENDPOINT` in `js/main.js` is deliberately left as a
placeholder (`"REPLACE_WITH_YOUR_FORM_ENDPOINT"`), so **until you set a
real value it correctly refuses to claim success** — it shows an honest
"this form hasn't been connected to an inbox yet" message instead, rather
than silently discarding messages or falsely telling someone their
enquiry was sent. To connect it:
1. Sign up at [formspree.io](https://formspree.io) (free tier is fine)
   and create a form pointed at your real inbox.
2. Copy the endpoint URL it gives you (`https://formspree.io/f/xxxxxxxx`).
3. In `js/main.js`, find `initContactForm` and replace the value of
   `FORM_ENDPOINT` with that URL.
4. Submit a real test message and confirm it arrives.

A hidden honeypot field (`_gotcha`) is already included for spam
filtering — no CAPTCHA needed, and it's fully invisible to real visitors
and screen readers. If you use a different service instead of Formspree,
check it supports the same "POST + `Accept: application/json`" pattern,
or ask me to adjust the code for it.

**Privacy Notice (`privacy.html`):** a draft page exists, linked from the
contact form and every page footer, but it deliberately stops short of
inventing specifics. It needs:
- The data controller's registered name (and ICO registration number, if
  applicable)
- Naming the actual form-delivery service once connected (e.g. Formspree)
  and a link to that provider's own privacy policy
- A real data-retention period for enquiry messages
- Confirmation this covers the contact form only — extend it before
  collecting any further personal data (assessments, casework, etc.)

**Imagery:** if/when you'd like photography added, the brief's guidance
(everyday independence — cooking, travel, technology, work, family life;
never sad/medical/stereotypical imagery) has been kept in mind in the
layout, and there are natural slots in the hero and "Why Shoreline Vision and Mobility Services"
sections to drop real, rights-cleared photography in later.

## Suggested next steps

1. Confirm the practitioner/business contact details and drop them into
   the placeholders (a simple find-and-replace for the bracketed text).
2. Provide qualifications/experience for the About page — nothing has been
   guessed, so this page is the most placeholder-heavy right now.
3. Decide on real (or removed) pricing figures.
4. Wire up the contact form to an inbox.
5. If useful, I can also add a short Privacy Notice / cookies note, an
   accessibility statement as its own page (currently it's a section on the
   Contact page), or start sourcing/commissioning appropriate photography.
