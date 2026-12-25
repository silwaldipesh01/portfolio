---
name: Dipesh Silwal
description: A one-page portfolio written as a blackboard proof, chalk on slate by default and marker on whiteboard on request.
colors:
  slate-board: "#1E2A24"
  slate-deep: "#17211C"
  chalk-white: "#ECEEE6"
  chalk-dim: "#C3CABF"
  chalk-faint: "rgba(236, 238, 230, .22)"
  sky-chalk: "#8FD3F4"
  yellow-chalk: "#F2D75C"
  on-yellow-chalk: "#1E2A24"
  whiteboard: "#F7F8F6"
  whiteboard-deep: "#ECEEEA"
  marker-black: "#1B1F24"
  marker-dim: "#4A525C"
  marker-faint: "rgba(27, 31, 36, .18)"
  marker-blue: "#1F5FD1"
  marker-green: "#137A4B"
  on-marker-green: "#FFFFFF"
typography:
  display:
    fontFamily: "Kalam, Comic Sans MS, cursive"
    fontSize: "clamp(2.4rem, 6.4vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Kalam, Comic Sans MS, cursive"
    fontSize: "clamp(1.9rem, 4vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.1
  headline-big:
    fontFamily: "Kalam, Comic Sans MS, cursive"
    fontSize: "clamp(2.2rem, 5.5vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "Kalam, Comic Sans MS, cursive"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.05
  title-sm:
    fontFamily: "Kalam, Comic Sans MS, cursive"
    fontSize: "clamp(1.5rem, 2.6vw, 1.9rem)"
    fontWeight: 700
    lineHeight: 1.05
  mark:
    fontFamily: "Kalam, Comic Sans MS, cursive"
    fontSize: "clamp(2.2rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1
  chalk-set:
    fontFamily: "Kalam, Comic Sans MS, cursive"
    fontSize: "1.45rem"
    fontWeight: 400
    lineHeight: 1.35
  lede:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.6
  code:
    fontFamily: "ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "0.9em"
    fontWeight: 400
rounded:
  focus: "2px"
  chip: "3px"
  md: "4px"
spacing:
  s1: "0.5rem"
  s2: "0.75rem"
  s3: "1rem"
  s4: "1.5rem"
  s5: "2rem"
  s6: "3rem"
  s7: "4.5rem"
  s8: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.yellow-chalk}"
    textColor: "{colors.on-yellow-chalk}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1.3rem"
  button-primary-big:
    backgroundColor: "{colors.yellow-chalk}"
    textColor: "{colors.on-yellow-chalk}"
    rounded: "{rounded.md}"
    padding: "1rem 1.5rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.md}"
    padding: "0.8rem 1.1rem"
  button-outline-hover:
    backgroundColor: "{colors.chalk-faint}"
    textColor: "{colors.chalk-white}"
  board-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-white}"
    rounded: "{rounded.md}"
    padding: "0.4rem 0.8rem"
  stack-chip:
    backgroundColor: "transparent"
    textColor: "{colors.sky-chalk}"
    rounded: "{rounded.chip}"
    padding: "0 0.55rem"
  nav-bar:
    backgroundColor: "{colors.slate-board}"
    textColor: "{colors.chalk-dim}"
    height: "4rem"
---

# Design System: Dipesh Silwal

## Overview

**Creative North Star: "The Blackboard Proof"**

The site is a proof worked on a slate-green chalkboard. The page states a theorem ("Dipesh Silwal builds real software"), lists numbered proof steps that each cite a repository, then closes with Q.E.D. and a way to get in touch. Each section has a mathematical role: Lemma for the worked projects, Given for skills, Definitions for the about section, Hence for contact. Lettering is chalked in Kalam. Every sentence that has to be read is set in Atkinson Hyperlegible. Structure comes from hand-drawn SVG strokes (wobbly boxes, a yellow underline, a curved arrow), not from cards or tiles.

The board has two surfaces of the same proof. Chalkboard (dark, `data-board="chalk"`) is the default and carries the material texture: a faint fractal-noise dust layer over the whole board, plus an SVG displacement filter (`#chalk`) that roughens chalked lettering and strokes. Whiteboard (light, `data-board="white"`) swaps chalk for marker: near-black ink, blue and green markers, no dust and no grain. Chalkboard is the default on first visit regardless of system setting; a choice made with the toggle is saved in `localStorage` under `board`.

The design rejects the dark bento grid of rounded tiles, template portfolio looks, flashiness and plainness. Motion is chalk being written: the proof writes itself on at load, and everything below it writes on as you scroll.

**Key Characteristics:**
- Slate-green board with three chalks: white for text, sky blue for labels and numbers, yellow for proof, Q.E.D. and actions.
- Two typefaces with strict jobs: Kalam for chalked marks, Atkinson Hyperlegible for prose.
- Hand-drawn SVG boxes, underlines and arrows instead of containers, with non-scaling 2.5 to 3px strokes.
- Dashed chalk rules divide sections. Corners stay square or nearly square (4px at most).
- A single clip-path write-on at load, skipped entirely under reduced motion.

## Colors

The board is a muted green-black slate written in three chalks. The whiteboard theme maps each chalk role onto a marker. Every token is a CSS custom property on `:root`, and `:root[data-board="white"]` redefines it.

### Primary
- **Yellow Chalk** (#F2D75C, `--yellow`): the action and conclusion colour. Used for "Proof." and "Hence," labels, the Q.E.D. mark and its arrow, the primary button fill, link underlines on hover, check marks, the set braces, the focus outline and text selection. On the whiteboard this role becomes **Marker Green** (#137A4B), with white text on fills.

### Secondary
- **Sky Chalk** (#8FD3F4, `--blue`): the labelling colour. Used for "Theorem.", "Lemma.", "Given." and "Definitions." labels, step and project numbers, set names and fact terms, stack chips and inline `code`. On the whiteboard it becomes **Marker Blue** (#1F5FD1).

### Neutral
- **Slate Board** (#1E2A24, `--board`): the page ground and the `theme-color`. Whiteboard: #F7F8F6.
- **Slate Deep** (#17211C, `--board-deep`): the recessed surface behind images and the scrollbar track. Whiteboard: #ECEEEA.
- **Chalk White** (#ECEEE6, `--chalk`): headings, primary text, and the strokes of hand-drawn boxes. Whiteboard: Marker Black #1B1F24.
- **Chalk Dim** (#C3CABF, `--chalk-dim`): secondary prose such as step descriptions, subtitles, captions, nav links and the footer. Whiteboard: #4A525C.
- **Chalk Faint** (rgba(236, 238, 230, .22), `--chalk-faint`): dashed rules, outline-button borders, image frames and hover washes. Whiteboard: rgba(27, 31, 36, .18).

### Named Rules
**The Three Chalks Rule.** The board has white, sky blue and yellow, and nothing else. Blue names things (labels, numbers, terms). Yellow concludes or acts (Proof, Q.E.D., Hence, buttons, focus). A fourth hue never enters.

**The Marker Swap Rule.** The whiteboard is not an inverted chalkboard. Each role maps to a real marker colour (black, blue, green). The `--yellow` token is green on the whiteboard, so when you add a colour, add it by role, never by hue name.

## Typography

**Display Font:** Kalam (self-hosted, 400 and 700), with Comic Sans MS and cursive as fallbacks. It is the chalk hand, used for the name, labels, headings, numbers, set contents and the Q.E.D. mark.
**Body Font:** Atkinson Hyperlegible (self-hosted, 400 and 700), with system-ui and sans-serif as fallbacks. It sets every sentence a recruiter must read quickly, as well as buttons and links.
**Mono:** ui-monospace, Cascadia Code, Consolas, at 0.9em, tinted sky blue. Used only for inline code names.

### Hierarchy
- **Display** (Kalam 700, clamp(2.4rem, 6.4vw, 5.25rem), line-height 1.02, -0.01em, max 18ch, balanced): only the theorem statement.
- **Headline** (Kalam 700, clamp(1.9rem, 4vw, 2.8rem), 1.1): section headings. They open with a run-in proof label. **Headline Big** (clamp(2.2rem, 5.5vw, 4rem)) is used for the contact conclusion.
- **Title** (Kalam 700, clamp(2rem, 4vw, 3rem), 1.05): the featured project. **Title Small** (clamp(1.5rem, 2.6vw, 1.9rem)) is used for the other projects.
- **Mark** (Kalam 700, clamp(2.2rem, 4vw, 3rem), 1): the yellow Q.E.D. with its solid tombstone square.
- **Chalk Set** (Kalam 400, 1.45rem, 1.35): set contents written as `{ C, C++, C# }`.
- **Lede** (Atkinson 400, 1.25rem to 1.3rem, max 44 to 50ch): opening paragraphs.
- **Body** (Atkinson 400, 1.125rem, line-height 1.6; 1.0625rem below 720px): all other prose, kept within 62ch.
- **Label** (Atkinson 700, 0.95rem to 1.15rem): button text, links, socials, the Q.E.D. call to action.

### Named Rules
**The Chalk Hand Rule.** Kalam is used for marks and short statements. Atkinson Hyperlegible is used for anything read as a sentence. A paragraph is never set in Kalam.

**The Run-in Label Rule.** Proof labels ("Theorem.", "Lemma.", "Given.", "Definitions.", "Proof.", "Hence,") sit inline at the start of their statement, in the same Kalam line, the way they appear in written mathematics. They are never detached as small uppercase eyebrows above a heading.

## Layout

There is one column of sections inside `.wrap`, with width min(1200px, 100% minus side gutters of clamp(1.25rem, 5vw, 4rem)). Sections are padded 4.5rem top and bottom (3rem below 720px) and separated by a 1px dashed chalk-faint top rule. The spacing scale is `--s1` to `--s8` (0.5, 0.75, 1, 1.5, 2, 3, 4.5, 7rem).

- **Hero:** a boxed theorem, then a two-column proof grid. The steps sit on the left (2.75rem number gutter, max 62ch). The Q.E.D. sits bottom right, rotated -4deg.
- **Feature:** a 5fr/6fr text-to-image grid with a clamp(2rem, 5vw, 4.5rem) gap.
- **Other projects:** three columns divided by dashed vertical rules under a 2px chalk-faint top line, with no card backgrounds.
- **Sets and facts:** definition grids (8.5rem or 7.5rem term column) with a dashed rule under each row. Skills use two columns.
- **Breakpoints:** at 960px, the feature, about and project grids collapse to one column and the image moves above the text. At 720px, the bar stops being sticky, the nav wraps onto its own scrollable row, the proof becomes one column, and the Q.E.D. moves left and rotates -3deg.
- The sticky bar is 4rem high. `scroll-padding-top` is 5rem.

## Elevation & Depth

The board is flat. Depth comes from texture, not from layering: the chalk dust noise (opacity 0.12 on the chalkboard, 0 on the whiteboard) and the `#chalk` displacement filter on lettering. The sticky bar uses a 92% board tint with `backdrop-filter: saturate(1.2) blur(6px)` and a faint bottom border.

**Shadow Vocabulary:**
- `0 8px 18px -8px rgba(0, 0, 0, .55)`: only on primary-button hover, paired with a 2px lift. It goes away on `:active`.

### Named Rules
**The Flat Slate Rule.** Nothing rests above the board at rest. The only shadow is a soft, temporary response to hovering over a filled button.

**The Grain Belongs to Chalk Rule.** The dust layer and `#chalk` filter appear only when the board is not white. Marker on a whiteboard is clean.

## Shapes

Corners are square or barely softened: 4px for buttons, the toggle and image frames, 3px for stack chips, and 2px for the focus outline. Containers that need emphasis (the theorem, the contact conclusion) are drawn with an absolutely positioned SVG quadrilateral. Its corners are slightly off-true, it uses a 3px non-scaling chalk stroke at 0.9 opacity, and it has round joins. The underline under "Proof." is a 2.5px yellow cubic curve. Arrows (Q.E.D. call to action, footer) are hand-drawn open paths with round caps. Dividers are dashed (1px) or solid chalk-faint (2px).

### Named Rules
**The Drawn Box Rule.** Emphasis is drawn as a stroke around content, never filled into a rounded tile. Every drawn box varies its corner coordinates so that no two look machine-made.

**Hero layout.** On screens ≥1000px the boxed theorem (5fr) and the proof (6fr) sit side by side, with Q.E.D. right-aligned under the last step; below that they stack.

## Components

**Primary Button** (`.btn`): the only filled element on the board. Yellow chalk fill, on-yellow text, Atkinson 700 at 1.05rem, padding 0.85rem 1.3rem, 4px corners, optional trailing 1.2rem stroke icon. Hover lifts it 2px with the soft shadow. Active returns it to rest. Focus shows the global dashed outline. The big variant (`.btn--big`) uses padding 1rem 1.5rem and clamp(1rem, 2.2vw, 1.25rem) text, and wraps anywhere for long email addresses.

**Outline Button** (`.copy`, `.board-toggle`): a quiet secondary action. Transparent with a 2px chalk-faint border and 4px corners. On hover the border turns full chalk and a chalk-faint wash appears. The board toggle carries a 1.1rem stroke icon, uses padding 0.4rem 0.8rem, and its label names the theme it switches to. Its `aria-pressed` state reflects whiteboard on.

**Stack Chip** (`.stack span`): a Kalam 1.05rem tech label in sky chalk, with a 1.5px currentColor border, 3px corners, padding 0 0.55rem and line-height 1.7. Not interactive.

**Proof Step** (`.steps li`, signature): a Kalam sky-blue number (1.7em) in a 2.75rem gutter, a Kalam 700 chalk-white link to the repo (1.55em), and a dim Atkinson description. Hover or focus draws a 2px yellow underline across the link from left to right over 0.35s.

**Q.E.D. Mark** (`.qed`, signature): the primary call to action. A yellow Kalam "Q.E.D." followed by a solid tombstone square, above an Atkinson 700 call to action with a hand-drawn yellow arrow. The whole block is rotated -4deg. On hover the arrow moves 6px right and the call to action gains a yellow underline.

**Text Link** (`.link`, `.socials a`): Atkinson 700, 2px yellow underline offset 0.2em, turning yellow on hover. Social links carry 1.5rem stroke icons (stroke-width 1.8).

**Navigation Bar** (`.bar`): sticky, 4rem high. The Kalam 700 name (1.4rem) is on the left. Dim 1rem nav links get a yellow underline and full chalk colour on hover. The board toggle is on the right.

**Check List** (`.ticks`): items with a 2rem indent and a hand-drawn yellow check SVG.

**Set Definition** (`.sets`): a blue Kalam term followed by a dim " =" and Kalam contents in yellow braces.

**Focus:** a global `3px dashed` yellow outline with a 4px offset.

**Motion:** the `.chalk` write-on. Clip-path goes from inset(0 100% 0 0) to inset(0 -10% 0 0) while opacity goes from 0.2 to 1, over 0.9s with `cubic-bezier(.16, 1, .3, 1)`, staggered by `--i` × 110ms + 80ms. Drawn boxes write on over 1s. All of this is inside `prefers-reduced-motion: no-preference`. Smooth scrolling is turned off under reduced motion.

**Scroll writing:** below the hero, `script.js` sets `--p` (0–1) on headings, text rows, buttons, set rows, jobs and the contact box from their screen position, `p = clamp((0.98·vh − top) / (0.28·vh), 0, 1)`, so items write left to right as they enter and are complete by ~70% of the viewport; scrolling back rubs them out. Reveal is `clip-path` to the writing edge plus opacity 0.35→1. Headings carry a chalk stick (`::after`, chalk colour, grain filter) riding the edge while `--tip` is 1; on the whiteboard it becomes a blue marker. Enabled only by the `html.scrub` class, which is never added under reduced motion or without JavaScript.

## Do's and Don'ts

### Do:
- **Do** frame every section as a step of the proof, with a run-in Kalam label inline in the heading ("Lemma.", "Given.", "Hence,").
- **Do** use sky chalk (#8FD3F4) for labels and numbers, and yellow chalk (#F2D75C) only for conclusions, actions and focus.
- **Do** draw emphasis with hand-drawn SVG strokes (3px box, 2.5px underline) using `vector-effect: non-scaling-stroke`.
- **Do** set every readable sentence in Atkinson Hyperlegible at 1.125rem / 1.6, within 62ch.
- **Do** redefine colours through the `:root[data-board="white"]` tokens, so the whiteboard maps each role to a marker colour.
- **Do** wrap any new motion in `prefers-reduced-motion: no-preference`, and keep the load write-on as the only authored entrance.

### Don't:
- **Don't** build a dark bento grid or rounded card tiles. Projects are divided by dashed rules, not boxed into cards.
- **Don't** add a fourth chalk hue or a gradient.
- **Don't** set paragraphs in Kalam, and don't detach proof labels into small uppercase eyebrows above headings.
- **Don't** apply the dust layer or `#chalk` grain filter on the whiteboard.
- **Don't** put a shadow on anything at rest. The only shadow is the primary button's hover response.
- **Don't** round corners beyond 4px.
