# Shoreline Vision and Mobility Services — Screen Reader User-Journey Test Script

**Status: awaiting real assistive-technology testing.** Nothing in this
document should be read as a pass/fail from actual screen-reader software
until a human tester has run it and filled in the results tables below.

## What has and hasn't been tested

This is the most important section — read it before anything else.

| Combination | Status |
|---|---|
| Safari + VoiceOver, macOS | **Not tested.** No safe, reliable way to enable macOS VoiceOver and capture its actual spoken output as text from this environment — see note below. Manual script provided. |
| Chrome/Firefox + NVDA, Windows | **Not tested.** No Windows environment available. Manual script provided. |
| Safari + VoiceOver, iPhone | **Not tested.** No iOS device available. Manual script provided. |
| Chrome + TalkBack, Android | **Not tested.** No Android device available. Manual script provided. |

**Why VoiceOver-on-this-Mac wasn't attempted:** VoiceOver is installed (it's
built into macOS), but there is no console or log of what it actually
*speaks* — the only way to verify an announcement is to genuinely hear it,
which requires a human. Turning VoiceOver on would also take over
keyboard input system-wide for the session. So rather than toggle it on
and produce output I can't honestly verify as "what VoiceOver said,"
category 1 testing is left to a human tester using the script below.

**What *was* done instead (category 2 — browser accessibility tree, not a
screen reader):** the site's computed accessible names, roles, states,
landmark structure, heading outline, and disclosure (expanded/collapsed)
states were inspected live via Chrome's accessibility tree (the same
underlying data screen readers consume, but not screen-reader software
itself, and not a substitute for hearing actual speech output). Full
results are in the accompanying chat report. Findings from that pass are
called out inline below, marked **[Verified via browser accessibility
tree]**, so the human tester knows what to expect and what to specifically
listen for.

---

## Before you start (tester setup)

**macOS + Safari + VoiceOver**
1. System Settings → Accessibility → VoiceOver → turn on (or ⌘F5).
2. Open Safari, navigate to the site (`index.html` via a local server, e.g.
   `python3 -m http.server 8000` from the `Shoreline` folder, then
   `http://localhost:8000/`).
3. Useful VoiceOver commands: VO = Control+Option. VO+A (read all), VO+U
   (rotor), VO+Right/Left (next/previous item), VO+Space (activate),
   Tab (next focusable), Escape (dismiss/close).

**Windows + Chrome or Firefox + NVDA**
1. Install NVDA (free): https://www.nvidia.com/... — actually:
   https://www.nvaccess.org/download/
2. Start NVDA, open Chrome or Firefox, navigate to the same local URL
   (copy the site folder to the Windows machine, or serve it over the
   network from the Mac and browse to that IP).
3. Useful NVDA commands: Insert+Down (read all), Insert+F7 (elements
   list — links/headings/landmarks), H (next heading), D (next landmark),
   Tab (next focusable), Enter/Space (activate), Escape (dismiss).

**iPhone + Safari + VoiceOver**
1. Settings → Accessibility → VoiceOver → on.
2. Safari → same local URL (phone and computer must be on the same
   network; use the computer's local IP, not `localhost`).
3. Swipe right/left (next/previous item), double-tap (activate), two-finger
   swipe up (read all), rotor: turn two fingers like a dial.

**Android + Chrome + TalkBack**
1. Settings → Accessibility → TalkBack → on.
2. Chrome → same local URL.
3. Swipe right/left (next/previous item), double-tap (activate), swipe
   up-then-right (reading controls menu, incl. headings/links).

---

## Reporting template

Copy this block for **every** individual test and fill it in:

```
Screen reader / Browser / OS:
Journey / step:
Exact action taken:
What was announced (verbatim if possible):
Expected result:
Pass / Fail:
Change made (if any):
Confirmed on retest (Y/N/N-A):
```

---

## Journey 1 — Homepage orientation

**Goal:** without sight, can a first-time visitor tell what the business
does, who it's for, and that there are two routes in (individual vs
organisation), within the first minute?

1. Load `index.html`. Let the screen reader announce the page title.
   **Expect:** "Shoreline Vision and Mobility Services | Specialist Sensory Rehabilitation &
   Accessibility Consultancy, Shropshire".
2. Jump to the first heading (H key in NVDA / VO+Cmd+H in VoiceOver).
   **Expect:** H1 "Helping people live independently. Helping
   organisations become more accessible." — read this alone and judge:
   does it convey purpose without seeing the page?
3. Continue reading forward (don't skip) through the hero paragraph and
   the two hero buttons.
   **Expect to hear, in order:** the eyebrow line "Specialist Sensory
   Rehabilitation & Accessibility Consultancy", the H1, a paragraph
   naming who's served (blind, visually impaired, deafblind people,
   families, organisations), then link "I'm looking for support" and
   link "I'm an organisation or professional".
4. Judge: after step 3, could you tell a friend (a) what the business
   does, (b) who it helps, (c) that there are two separate paths in?

Record one reporting block for this journey.

## Journey 2 — Landmark navigation

1. Open the landmarks/regions list (VO+U → Landmarks; NVDA Insert+F7 →
   Landmarks; or D key to jump landmark-to-landmark).
   **Expect landmarks:** Banner, Navigation ("Primary"), Main, Navigation
   ("Footer"), Contentinfo.
2. **[Verified via browser accessibility tree]** At a narrow/mobile
   screen width, with the hamburger menu closed, the "Primary" navigation
   landmark does **not** appear in this list at all — only "Footer" does.
   It appears again as soon as the menu is opened. This was measured, not
   guessed: confirmed absent at 375px width while closed, confirmed
   present once opened, and confirmed present throughout at desktop
   widths (≥1024px) where the menu never collapses.
   **Tester action:** on a phone-width window/device, check whether you
   can still easily find and open the menu (via Tab or the Banner
   landmark) *before* "Primary" appears in the landmarks list. Note
   whether this feels reasonable or confusing.
3. Enter each landmark in turn and confirm its content matches its name
   (Banner → logo/utility bar; Main → the page's actual content; Footer
   nav → sitemap links; Contentinfo → copyright/legal line).

## Journey 3 — Heading navigation (repeat per page: all 7 pages)

**[Verified via browser accessibility tree]** already confirms, for every
page: exactly one H1, no skipped heading levels (no H1→H3 jump), and a
logical nesting order. What still needs a human ear:

1. Jump heading-to-heading only (H key / VO+Cmd+H), skipping all body
   text, for each of the 7 pages.
2. **Expect the H1 alone to identify the page** on: For Individuals, For
   Organisations, Services, About, Privacy. **Flag for judgement** (not
   an automatic defect — these are deliberate marketing headlines, not
   literal page names) on:
   - **Contact**: H1 is "Let's talk about what you'd like to achieve." —
     does hearing only this heading make it clear you're on the Contact
     page? The page `<title>` does say "Contact", but titles aren't
     always announced mid-navigation.
   - **Homepage**: H1 is the tagline, not "Home" — expected and fine for
     a homepage, confirm it doesn't read oddly in a heading-only pass.
3. On every page, the footer contributes two more H2s at the very end:
   "Explore" and "Get in touch" (identical text and level on every
   page). Heard with no other context, judge whether these still make
   sense, or whether they're confusing in a heading-only skim.
4. On About, confirm the placeholder heading `[Practitioner name to be
   confirmed]` reads sensibly as a heading (it's deliberately a
   placeholder — once real name is added this becomes a normal heading).

## Journey 4 — Primary navigation & mobile menu

**[Verified via browser accessibility tree]**: closed menu's 6 links +
"Get in touch" button are completely absent from the tree (not just
hidden, not present at all) and untabbable; opening it makes all 7 appear
in the correct order (Home → For Individuals → For Organisations →
Services → About → Contact → Get in touch); Escape closes it and returns
focus to the Menu button (confirmed via focus-tracking, not by ear);
`aria-expanded` toggles false/true correctly; the button's name changes
"Menu" ⇄ "Close menu".

Still needs a human ear, on a narrow viewport/real phone:

1. Tab to the Menu button. **Expect:** "Menu, button, collapsed" (or
   equivalent phrasing for the AT in use).
2. Activate it. **Expect:** announcement changes to "Close menu, button,
   expanded" (exact wording varies by AT).
3. Continue tabbing through all 6 links then "Get in touch". **Expect:**
   each announced as "link" + its text, in that order, with no repeats
   and no unexpected stops.
4. Press Escape. **Expect:** menu visibly/audibly closes, and the very
   next Tab or the current focus should be back on the Menu button —
   confirm by pressing Shift+Tab or just noting where the AT says focus
   now is.
5. Tab forward past where the menu used to be. **Expect:** the 6 links
   and "Get in touch" (mobile) are *not* announced at all — confirm you
   land on the hero's first link instead.

## Journey 5 — Finding individual support

1. From the homepage, using headings or links navigation, locate "Vision
   Rehabilitation".
2. Locate "Deafblind Rehabilitation & Support".
3. Locate "Assistive Technology" and confirm you can tell — from the
   heading + surrounding paragraph, read together — that it covers
   phones, screen readers and magnification, not just "technology" in
   the abstract.
4. Activate the "Learn more about Vision Rehabilitation" link.
   **Expect:** lands on `services.html`, focus/reading position at or
   near the "Vision Rehabilitation" heading (it's a same-page anchor
   target, `#vision-rehabilitation`) — confirm the browser actually
   scrolls/focuses there and the AT announces the right heading next,
   not the top of the page.
5. Repeat for "Learn more about Deafblind support" and "Learn more about
   Assistive Technology".

## Journey 6 — Finding organisational support

1. From the homepage or primary nav, reach "For Organisations".
2. Locate consultancy, training and sensory-inclusion-audit information
   (all under "Practical, defensible accessibility" and "Specialist
   casework you can commission with confidence").
3. Determine how an organisation enquires — locate "Discuss your
   requirements" (hero) or "Get in touch" (footer/nav) and confirm both
   are unambiguous as ways to make contact.

## Journey 7 — FAQ disclosures (For Individuals page)

**[Verified via browser accessibility tree]**: role is `DisclosureTriangle`
(a native `<details>/<summary>`); accessible name is exactly the question
text with no stray `+`/`–` character (this was a defect, fixed — the
marker used to leak into the name as "...to get in touch? +"; confirmed
now reads as the question alone); `expanded` property correctly toggles
false → true → false across activations.

Still needs a human ear, for all 4 FAQ items:

1. Tab to the first FAQ question. **Expect:** announced as the question
   text, with a role indicating it discloses more content, and a
   collapsed/expanded state — confirm the *state* is actually spoken,
   not just inferable from role.
2. Activate it (Enter/Space, or double-tap on mobile). **Expect:** state
   announced as changed to expanded; confirm the AT then either
   auto-reads or makes easily reachable the revealed answer directly
   after the question — not somewhere unexpected.
3. Confirm the answer, once read, logically follows from the question
   (no orphaned content, no "as above" references that don't make sense
   read aloud).
4. Collapse it again and confirm the state announcement changes back.

## Journey 8 — Accessibility toolbar controls

**[Verified via browser accessibility tree]**: `aria-pressed` was
confirmed toggling correctly, live, for all three text-size buttons and
the contrast toggle (base→A++→base and off→on→off), and their accessible
names were confirmed as exactly: **"A — default text size"**,
**"A+ — larger text"**, **"A++ — largest text"**, **"High contrast"**.

Still needs a human ear:

1. Tab to each of A, A+, A++ in turn. **Expect to hear the full name
   including the effect**, e.g. "A++ — largest text, button, pressed" or
   "not pressed" — confirm the *state word* ("pressed"/"selected", or its
   absence) is actually spoken, since wording varies by AT and this
   matters for the requirement.
2. Activate A++. **Expect:** text visibly enlarges; confirm the AT
   doesn't unexpectedly move focus away from the button, and confirm on
   the *next* pass through the three buttons that only A++ now reports
   pressed.
3. Tab to "High contrast" and activate it. **Expect:** name "High
   contrast", state changes from not-pressed to pressed, and — separately
   — confirm focus stays on the button (doesn't jump to the top of the
   page or elsewhere).
4. Deactivate it and confirm the state announcement reverts.

## Journey 9 — Contact form

**[Verified via browser accessibility tree]**: every field's `required`
state is exposed natively (not just visible "(required)" text);
`aria-invalid` was confirmed set/cleared correctly per field, including
on the radio group; the error summary was confirmed to receive focus on
submission and its links were confirmed to move focus to the
corresponding field; after correcting all fields and resubmitting, all
`aria-invalid` states were confirmed cleared.

Still needs a human ear — **do not click "Send message" with a real
network connection while `FORM_ENDPOINT` in `js/main.js` is still the
placeholder value; that's expected to show a "not connected yet" message,
not a real send, so don't treat that as a live-delivery test**:

1. Tab into "Full name". **Expect:** label "Full name", "required" state
   announced (not just visually shown).
2. Continue through Email address, Telephone number (confirm this one is
   announced as optional, or at least not as required), the "I am
   contacting Shoreline Vision and Mobility Services as" radio group (confirm the group/legend
   text is announced once, sensibly, not repeated per radio), and "How
   can we help?" (confirm its hint text is announced alongside or before
   the field, not lost).
3. Tab to "Send message" and activate it with all fields empty.
   **Expect:** focus moves to an error summary; it's announced (an
   "alert" or similar); it lists the problems.
4. Navigate the error summary's items and activate the first one.
   **Expect:** focus moves directly to the "Full name" field.
5. Fill in a valid name, valid email, select a radio option, and a
   message. Tab to Send message and activate again.
   **Expect:** since `FORM_ENDPOINT` is still a placeholder, expect a
   message explaining the form isn't connected to an inbox yet — this is
   correct, expected behaviour, not a bug. Confirm this message is
   announced and that all your entered details are still present
   afterwards (nothing was cleared).
6. As a separate check, submit with *one* field wrong (e.g. an
   unambiguously invalid email like "not-an-email") and everything else
   correct. **Expect:** only the email error appears/is announced; the
   other fields are not flagged.

## Journey 10 — Privacy Notice

1. Navigate to `privacy.html` (via the footer link, or contact page link).
2. Confirm the page `<title>` and H1 both clearly say "Privacy Notice".
3. Heading-navigate through the page. **Expect:** a clean run of H2s
   ("Who we are", "What we collect through this website", "How we use
   it", "How your message reaches us", "How long we keep it", "Your
   rights", "Contact us about privacy") — confirm each is a sensible
   entry point into its section on its own.
4. Go to the footer. **[Verified via browser accessibility tree]**:
   confirmed the footer's "Privacy Notice" link correctly carries
   `aria-current="page"` only on `privacy.html` itself, and is absent
   there on every other page. Confirm with your AT that current-page
   state is actually announced on this link (wording varies — "current
   page", "current item", etc.) when you're on Privacy, and not
   announced when you're elsewhere.

---

## Reading-quality checklist (apply throughout, all journeys)

For each item, note any occurrence with page/location and exact wording:

- [ ] Repeated or unnecessarily verbose announcements
- [ ] Unexplained punctuation or decorative characters — **note:** two
  known instances of this were found and fixed via browser accessibility
  tree inspection (the "→" arrow on "Learn more about…" links, and the
  "+"/"–" FAQ marker) — confirm with real AT that both now read cleanly,
  since tree inspection cannot confirm actual spoken output.
- [ ] Content read in an illogical order
- [ ] Missing context around lists, cards or quotations (the four
  goal-card quotes, e.g. *"I want to cook for myself again."*, are
  presented as plain quoted paragraphs with no introducing label read
  immediately before them by some AT — confirm they don't sound like
  disconnected/floating text)
- [ ] Controls whose state is not announced
- [ ] Links that don't make sense out of context
- [ ] Important information missing from the accessibility tree
- [ ] Focus moving unexpectedly (especially around the toolbar controls
  and the mobile menu)
- [ ] Duplicate announcements from visually-hidden text plus ARIA (the
  logo's hidden "(Home)" suffix and the toolbar buttons' hidden effect
  descriptions were built to avoid this — confirm neither doubles up
  with anything else nearby)
- [ ] Long blocks needing clearer headings or lists

---

## After testing

Once real AT testing is complete, this document's status line at the top
should be updated from "awaiting real assistive-technology testing" to
the actual outcome, and any defects found should be logged with the
reporting template above before being fixed.
