---
name: HireForge
description: Early-career tech roles in India, pinned to a placement-cell notice board.
colors:
  board-green: "#1e3a2f"
  board-deep: "#162c24"
  paper: "#f3ead6"
  paper-light: "#fbf5e6"
  ink: "#17150f"
  stamp-red: "#bf3426"
  mark-yellow: "#e7c94a"
typography:
  display:
    fontFamily: "Anton, 'Arial Narrow', Impact, sans-serif"
    fontSize: "5.4rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Anton, 'Arial Narrow', Impact, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.01em"
  body:
    fontFamily: "Barlow, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "0.68rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.16em"
rounded:
  none: "0px"
  pin: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "48px"
components:
  notice-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  nav-strip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "11px 18px"
  button-stamp:
    backgroundColor: "{colors.stamp-red}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "11px 18px"
  stamp-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.stamp-red}"
    rounded: "{rounded.none}"
    padding: "3px 8px"
  input:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
---

# Design System: HireForge

## Overview

**Creative North Star: "The Placement Board"**

HireForge looks like the notice board outside an Indian college placement office, rebuilt as a working job board: cream printed notices pinned to a deep green board, full of real openings with the company, location, salary in INR and role type in plain sight. The board is a surface for reading, not a poster of a board — every pin holds a live role, every stamp names a real role type, and the search slip is the primary way into the listings.

The world is flat printed ink on paper. There is no fake cork texture, no corkboard noise, no gradients, no glass and no invented social proof. Warm paper (`#f3ead6`) and near-black ink (`#17150f`) carry almost everything; the deep green board (`#1e3a2f`) frames the sheets, and red rubber-stamp ink (`#bf3426`) plus one highlighter yellow (`#e7c94a`) mark actions and emphasis. Fine dashed rules do the work of ruled notice paper.

**Key Characteristics:**
- Cream paper sheets with a soft lift shadow pinned onto a flat deep green board.
- Anton in uppercase for notice headlines and role titles; Barlow for every reading size.
- Square corners everywhere except the 14px circular pin heads.
- Red rubber-stamp type tags rotated two degrees, used as labels, never as body copy.
- One highlighter-yellow block at most per headline, sized to the word and contained to its line box.

## Colors

A restrained four-ink print palette on a deep green ground, with paper as the light surface for all content.

### Primary
- **Board Green** (#1e3a2f): the page ground behind every sheet and the footer border base.
- **Stamp Red** (#bf3426): primary action buttons, role-type stamps, alert borders, link underlines and the "Admin" nav link. Darkened from the sketch's red so text and paper both clear 4.5:1 contrast.

### Secondary
- **Mark Yellow** (#e7c94a): solid highlighter block behind at most one word in a display headline (inline-block, sized to the word and never overlapping adjacent lines), focus rings on the green ground, and success accents.

### Neutral
- **Paper** (#f3ead6): the notice sheet surface and light button text/icons.
- **Paper Light** (#fbf5e6): input fields and the search slip cells inside a paper sheet.
- **Ink** (#17150f): all body text, display type, ink buttons, input borders and dashed rules on paper. Secondary text uses ink at 68–75% opacity; nothing lighter is used for reading text.
- **Board Deep** (#162c24): html background and the dialog overlay tint.

### Named Rules

**The One Paper Rule.** Content lives on cream paper sheets; only section headings, count labels, back links and footer text sit directly on the green board.

**The Red Is Ink Rule.** Stamp red marks roles, primary actions and alerts. It never sets paragraphs or secondary metadata, and it never drops below 4.5:1 against its ground.

**The Four Ink Rule.** Every state is derived from these seven tokens (tints are alpha steps of ink or paper). No additional hues are introduced for charts, hovers or illustrations.

## Typography

**Display Fonts:** Anton (self-hosted WOFF2, latin + latin-ext), always uppercase, for notice headlines and job titles. **Body Fonts:** Barlow 400/600/700 (self-hosted WOFF2), for reading copy, labels and controls.

### Hierarchy
- **Display** (Anton 400, uppercase, `clamp(2.9rem, 7.4vw, 5.4rem)`, line-height 0.95, tracking 0.01em): landing headline only; never sentence case.
- **Headline** (Anton 400, uppercase, 1.5–3rem / 24–48px, line-height 0.95): page titles, section headings and job notice titles.
- **Body** (Barlow 400, 15–19px, line-height 1.5–1.65, measured to ≤62ch): descriptions, application messages and explanatory copy.
- **Label** (Barlow 700, 10–12px, uppercase, tracking 0.12–0.18em): navigation, field labels, company names above notice titles, counts and metadata tags.
- **Data** (Barlow 600–700, tabular numerals where possible): salaries in Indian digit grouping (`₹14,00,000/yr`, internship stipends `/mo`) and dates (`19 Dec 2026`).

**The Headline Upper Rule.** Anton is never set in sentence case or mixed case; every display line is written uppercase by CSS, while the underlying copy stays in normal sentence case.

## Layout

- **Container:** `max-w-6xl` (1152px) with 16px side padding for the landing, listings, companies and dashboard; `max-w-4xl` for job detail and application lists; `max-w-3xl` for the company creation form; `max-w-xl` for 404 and `max-w-md` for auth sheets.
- **Landing first viewport:** a 2-column grid (`1.35fr .85fr`) at `lg` (1024px+) with the large notice on the left and two stacked job notices on the right; single column below `lg`.
- **Listings:** job and company sheets flow from 1 column on mobile to 2 at `sm` (640px) and 3 at `lg` (1024px), with a 24px gap; alternating ±0.6–0.9° notice rotation on display sheets only.
- **Dashboard and admin:** form sheet (`.95fr`) beside the current notices list (`1.35fr`) at `lg`, stacked below.
- **Spacing rhythm:** 20px page top under the nav strip, 28px before main content, 32px between major sections, 40–48px before the footer; fields stack at 16–20px; sheets use 24px padding (32–36px on desktop forms and hero).
- **Breakpoints:** `sm` 640px, `md` 768px, `lg` 1024px. Navigation collapses into a native `<details>` menu below `md`.

## Elevation & Depth

Flat ink on paper. The only elevated object is a paper sheet: it carries a single soft lift shadow and no border. Nothing else casts a shadow except the small pin heads, which read as physical pin objects.

**Shadow Vocabulary**
- `sheet-lift` — `0 12px 28px rgba(0, 0, 0, 0.28)`: every `.sheet` (notices, nav strip, forms, dialogs, empty states).
- `pin-drop` — `0 2px 2px rgba(0, 0, 0, 0.35)`: the 14px red pin circle only.

**The Sheet Lift Rule.** Elevation is declared once per sheet: shadow, never shadow plus border. Buttons, inputs and tags are flat and use ink or stamp borders only.

## Shapes

- **Corners:** square, 0px radius on sheets, buttons, inputs, stamps, dialogs and tags. The sole rounded shape is the 14px circular pin head (`border-radius: 999px`).
- **Rules:** 2px solid or dashed ink lines at 20–50% opacity separate regions inside paper; a 2px solid border frames inputs and outline buttons.
- **Stamps:** 2px solid stamp-red border, stamp-red uppercase Barlow 700 at ~11px with 0.12em tracking, rotated -2deg; used for role types and "External" (ink variant).
- **Tilt:** hero and listing notices rotate between -0.9° and 0.8°; nav strip, forms, dialogs, tables and job detail sheets stay at 0°.
- **Search slip:** a 2px dashed ink rectangle divided into cells by 2px dashed rules, with a solid ink submit block.

## Components

- **Notice Sheet (`.sheet`)** — cream paper rectangle with the sheet lift shadow, 24px padding (36px on hero/forms), an optional centered red pin at the top edge. Used for every page header, form, notice and empty state.
- **Job Notice** — a clickable notice sheet (stretched title link over the whole card) with company label, optional New highlight for jobs under 24h old, posted date, Anton role title, location with Lucide MapPin, INR salary, a two-line description excerpt, role-type stamp, external ink stamp when external and a "View job" footer with Lucide arrow. Alternating tilt on listing grids; no tilt in admin lists.
- **Nav Strip** — a full-width paper sheet, 20px side padding, centered pin on desktop, Anton wordmark "HireForge", uppercase Barlow label links that underline in stamp red, Clerk `UserButton` when signed in, "Sign in" underline link plus ink "Sign up" and tilted stamp-red "Post a job" buttons. Mobile uses a native `<details>` menu holding the same links in a paper sheet.
- **Search Slip** — dashed bordered GET form (`/jobs`) with four cells: role/skill input, location input, role type Select Menu, and solid ink "Search" block. Labels sit above values; values use Anton; placeholders are ink at 65%.
- **Select Menu** — custom accessible combobox (button `role="combobox"` + `role="listbox"` options, arrow/Home/End/Enter/Escape keyboard support, hidden input for GET/POST forms) styled as a square paper-light panel with 2px ink border and sheet shadow; the active option inverts to ink with paper text and a mark-yellow check on the selected row. Used in the search slip and job forms.
- **Buttons** — `.btn-ink` (ink fill, paper text), `.btn-stamp` (stamp-red fill, paper text), `.btn-outline` (2px ink border, transparent; fills ink on hover). All are square, Barlow 700 uppercase 0.82rem, 0.09em tracking, 11px 18px padding; hover swaps fill at 120ms hard steps; disabled drops to 50% opacity; focus draws the ink outline inside paper sheets and the yellow outline on the board.
- **Stamp Tag** — inline-block stamp border rotated -2deg for role type; `stamp-ink` variant in current ink for "External". Never interactive.
- **Inputs & Textarea** — `.input`: paper-light fill, 2px ink/28% border, square, 10px 12px padding, ink text, 65% ink placeholder, ink border on focus, stamp-red border when invalid; labels use `.field-label`.
- **Dialog** — Radix dialog over an 85% board-deep overlay; content is a paper sheet up to 90vh tall with a Lucide X close control, used for the job application form and its success state.
- **Brand Mark & Company Monogram** — compact or large square paper tiles: the brand mark puts the "H" notice with red pin on board green (nav and footer); company monograms turn the first initials of a company name into a slightly rotated ink-bordered stamp on paper-light.
- **Job Detail Layout** — at `lg`, a two-column grid: the main notice sheet (title, meta on mobile, an apply strip placed above the description, then the notice body) beside a sticky sidebar of Job details and Company sheets; "More on the board" fills three columns below.
- **City Pin Map** — homepage section `Where the notices are`: a flat board-green India silhouette (320×355, Lambert conformal conic projection of Natural Earth 1:10m data with full Jammu & Kashmir / Ladakh included) on a paper sheet with red count pins for cities that have open jobs and a legend linking each city/remote row to `/jobs?location=...`. Pin positions come from a small city alias table in `src/lib/india-map.ts`.
- **Stamped Confirmation** — successful applications show a slightly rotated double-bordered red `RECEIVED` stamp with the current date, pressing in with `stamp-press` (360ms, reduced-motion safe).
- **Hero Motion** — the hero pin drops in (`pin-drop`) while the mark-yellow highlight sweeps behind "PINNED" (`mark-sweep`, 560ms with 160ms delay); both disabled under `prefers-reduced-motion`.
- **Loading State** — a static paper-sheet browser (`src/app/loading.tsx`) with a blank nav strip and "Loading the board…" while routes stream.
- **Feedback blocks** — errors are 2px stamp-red bordered blocks with red bold text on a 10% red tint; success uses a 2px ink border with a 50% mark-yellow tint. Empty states are a small notice sheet with an Anton line, one sentence of guidance and one ink or outline button.
- **Motion** — one orchestrated load moment: pinned notices settle in with a 10px drop and fade (`pin-settle`, 480ms, `cubic-bezier(0.2,0.8,0.2,1)`, staggered 90ms); controls change color in 120ms steps; all motion is disabled under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** keep content on paper sheets over the Board Green ground, with square corners and the single sheet-lift shadow.
- **Do** set display and notice titles in uppercase Anton and all reading text in Barlow at 15px or larger.
- **Do** keep role-type tags as red rubber stamps and external listings as ink stamps.
- **Do** show real fields on every notice: company, role, location, salary in INR with `/yr` or `/mo`, type and posted date.
- **Do** use Lucide icons at one stroke weight for arrows, location, calendar, external links and controls.
- **Do** use honest empty states and plain copy; label sample data as fictional in seed docs and never claim customers, counts or benchmarks that do not exist.
- **Do** keep focus outlines visible (ink on paper, mark yellow on the board) and respect `prefers-reduced-motion`.

### Don't:
- **Don't** add cork, paper grain, noise or gradient textures that pretend to be a material the page is not rendering.
- **Don't** round corners, use pills for controls, or add glass blur and decorative gradients.
- **Don't** put stamp red on long text or reduce ink opacity below 68% for reading copy.
- **Don't** tilt forms, dialogs, filters or data lists; tilt is for listing notices only.
- **Don't** add eyebrows, numbered section labels, fake testimonials, invented statistics or placeholder stock photos.
- **Don't** add a second accent hue, a second elevation style or a second display typeface.
