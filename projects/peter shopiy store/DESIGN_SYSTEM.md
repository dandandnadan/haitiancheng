---
name: "Rilavere v0.1"
description: "A light-bearing editorial gallery for dimensional relief art."
colors:
  amber-edge-light: "#DCA567"
  mineral-canvas: "#F2E8D8"
  warm-white-surface: "#FCF8F1"
  near-black-ink: "#111111"
  stone-muted: "#8E8375"
  mineral-rule: "#DED2C2"
typography:
  display:
    fontFamily: '"Rilavere Marcellus", Assistant, sans-serif'
    fontSize: "clamp(5.6rem, 8.7vw, 12.8rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.015em"
  headline:
    fontFamily: '"Rilavere Marcellus", Assistant, sans-serif'
    fontSize: "clamp(4.8rem, 6vw, 8.4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.015em"
  title:
    fontFamily: '"Rilavere Marcellus", Assistant, sans-serif'
    fontSize: "2.2rem"
    fontWeight: 400
    letterSpacing: "-0.015em"
  body:
    fontFamily: '"Rilavere Karla", Assistant, sans-serif'
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: "0.06rem"
  label:
    fontFamily: '"Rilavere Karla", Assistant, sans-serif'
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "0.05em"
rounded:
  flat: "0"
  control-facet: "12px"
spacing:
  action-gap: "1.4rem"
  media-gap: "2rem"
  copy-gap: "3rem"
  group-gap: "5rem"
  section-y: "clamp(8rem, 12vw, 16rem)"
components:
  button-primary:
    backgroundColor: "rgba(220, 165, 103, 0.94)"
    textColor: "#17120E"
    typography: "{typography.label}"
    rounded: "{rounded.control-facet}"
    padding: "0 3rem"
    height: "4.8rem"
  button-secondary:
    backgroundColor: "rgba(17, 17, 17, 0.58)"
    textColor: "{colors.warm-white-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.control-facet}"
    padding: "0 3rem"
    height: "4.8rem"
  card-editorial:
    backgroundColor: "{colors.warm-white-surface}"
    textColor: "{colors.near-black-ink}"
    rounded: "{rounded.flat}"
  field-email:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.near-black-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.flat}"
    padding: "1.5rem"
    height: "4.5rem"
---

# Design System: Rilavere v0.1

## Overview

**Creative North Star: "The Light-Bearing Gallery"**

Rilavere's visual system behaves like a quiet, light-bearing gallery: warm mineral fields recede, real relief photography supplies the visual event, and restrained editorial typography gives each image room to work. The system is tactile, spacious, and assured rather than decorative or catalog-first.

Marcellus brings monumental calm to display language while Karla keeps navigation, body copy, controls, and commerce precise. Color is deliberately narrow, square image fields keep the work visually honest, and depth comes from observable light, raised surfaces, and tonal contrast rather than ornamental effects.

**Key Characteristics:**

- Warm mineral and warm-white fields with near-black structure.
- Monumental serif display type paired with direct sans-serif utility type.
- Square, flat editorial media fields led by real product photography.
- Restrained amber used as an edge light and action cue.
- Quiet provenance and one composed opening motion with a static reduced-motion state.

## Colors

The palette is mineral, warm, and deliberately narrow so the artwork can carry saturated color without the interface competing with it.

### Primary

- **Amber Edge Light** (#DCA567): Reserved for primary actions, selection, and occasional linear emphasis; its rarity makes it legible.

### Neutral

- **Mineral Canvas** (#F2E8D8): The broad, warm page field that gives gallery sections a tactile ground.
- **Warm-White Surface** (#FCF8F1): A quieter light surface for relief explanations, reversed text, and image-adjacent breathing room.
- **Near-Black Ink** (#111111): Primary text, dark declarations, footer fields, and the structural half of high-contrast compositions.
- **Stone Muted** (#8E8375): Secondary copy, prices, definitions, and metadata that must recede without disappearing.
- **Mineral Rule** (#DED2C2): One-pixel dividers that organize content without creating boxed cards.

### Named Rules

**The Mineral Field Rule.** Canvas and surface colors own the large areas; amber remains a scarce edge light, never a page-scale fill.

## Typography

**Display Font:** Rilavere Marcellus (with the active theme heading fallback)
**Body Font:** Rilavere Karla (with the active theme body fallback)

**Character:** The pairing balances a gallery-label sense of permanence with modern commerce clarity. Marcellus carries statements; Karla handles everything a visitor must scan, compare, or act on.

Both typefaces are shipped as local TTF assets. Homepage delivery preloads them through Shopify's `preload_tag` filter, and the exact upstream SIL Open Font License 1.1 notices for Marcellus and Karla are bundled with the theme.

### Hierarchy

- **Display** (400, clamp(5.6rem, 8.7vw, 12.8rem), 0.92): Homepage-scale declarations and rare immersive titles; balance the line breaks and keep the measure controlled.
- **Headline** (400, clamp(4.8rem, 6vw, 8.4rem), 1): Major section statements with strong visual authority but less theatrical scale than the display role.
- **Title** (400, 2.2rem): Artwork names and compact editorial titles.
- **Body** (400, 1.6rem, 1.8): Explanations, provenance definitions, and commerce-supporting copy; keep long passages near 58-68rem.
- **Label** (700, 1.5rem, 0.05em): Navigation, buttons, and mood-axis endpoints; uppercase is reserved for short taxonomy labels, not paragraph text.

### Named Rules

**The Two-Voice Rule.** Marcellus speaks for the artwork; Karla speaks for navigation, explanation, and action.

## Layout

The layout uses Dawn's centered 120rem page width with 1.5rem mobile gutters and 5rem desktop gutters. Header gutters tighten to 3.2rem at tablet widths and return to 5rem at 990px. Full-bleed image-led moments may escape the container, but their text and actions return to the shared page-width alignment.

Primary editorial sections use fluid vertical breathing room (clamp(8rem, 12vw, 16rem)). Split compositions use unequal columns and generous fluid gaps; they collapse to one column when the relationship can no longer remain legible, typically at 990px or 750px. Product and detail imagery remains square (1:1), while text measures stay deliberately shorter than the available grid track.

Responsive changes preserve hierarchy rather than merely shrinking it: navigation swaps from the primary Logo to the primary mark, split content stacks, action groups become full-width where needed, and offset image pairs retain a smaller stagger. A surface may choose its own narrative sequence; section order is not a reusable system token.

The homepage uses a conversion-first sequence: static Hero, compact provenance band, Selected Pieces, truth-gated reviews, three-field Art Finder, full-width film, Size × Colour discovery, New Arrivals, six Featured Collections, Newsletter, Brand Story, trust band, and the multi-column Dawn Footer. Repetition is controlled by assigning each passage a different job and form: Dawn product rail, editor-only review empty state, fieldset selector, film field, tabbed image rail, preview-or-product rail, asymmetric collection grid, split story, and text-led trust strip.

## Elevation & Depth

The system uses no decorative card shadows. Depth is supplied by full-bleed photography, tonal shifts between canvas, surface, and ink, and occasional transparency over imagery; buttons alone may use a restrained inset highlight, inset lower edge, and soft offset shadow to read as tactile controls. The homepage header uses an 18px backdrop blur and a dark vertical gradient so live navigation remains legible without becoming a separate opaque bar. Its section container overlays the hero while the inner wrapper remains measurable. After the page moves by half the measured Header height, the section becomes fixed at the viewport top with a 69% near-black translucent field and remains visible in both scroll directions.

The composed opening motion is limited to an image settle (1500ms, cubic-bezier(0, 0, 0.3, 1)) and a content reveal (500ms, cubic-bezier(0.3, 1, 0.3, 1), delayed 220ms). The reveal changes only opacity and a 12px vertical translation; it does not blur or clip the content. Reduced-motion preferences remove both animations and reduce incidental transitions to a static state.

### Named Rules

**The Photograph Carries Depth Rule.** If a surface needs dimension, reveal it through real relief imagery, tonal fields, or restrained transparency before considering any shadow.

## Shapes

Media, cards, content fields, and email inputs are square and flat (0 radius). One-pixel rules provide structure without enclosing every element. Buttons alone receive restrained 12px facets: enough to read as tactile controls, never enough to become soft pills.

### Named Rules

**The Selective Facet Rule.** Keep imagery and editorial containers square; reserve the 12px facet for actions.

## Components

### Buttons

Buttons are compact, tactile, and restrained.

- **Shape:** A 4.8rem minimum height, 12px facet, and 0 3rem horizontal padding.
- **Primary:** Translucent amber over a near-black label with a quiet warm highlight border.
- **Secondary:** Translucent near-black with warm-white text and a fine mineral border; it should remain visibly secondary over imagery.
- **Hover / Focus:** Move upward by 1px over 160ms. Keyboard focus uses a 2px current-color outline with a 4px offset. Mobile action groups may stack and stretch to the available width.

### Cards / Containers

Editorial cards behave like gallery labels beneath artwork, not marketplace tiles.

- **Corner Style:** Square (0 radius).
- **Background:** Warm-white or mineral canvas, chosen to merge with the containing field.
- **Shadow Strategy:** None; reference Elevation & Depth.
- **Border:** None by default. Use a one-pixel mineral rule only when information needs separation.
- **Internal Padding:** Text aligns directly beneath the image with no padded card shell. Artwork names use the title role; prices use Stone Muted and tabular numerals.
- **Media Loading:** Editorial collection images that follow the full-height hero are lazy loaded while keeping live Dawn product data and card behavior.

### Inputs / Fields

Inputs retain Dawn's clear, functional geometry.

- **Style:** White field, square corners, 4.5rem height, and a one-pixel near-black stroke at reduced opacity.
- **Focus:** Increase the stroke to a clear near-black focus treatment; preserve a visible label and keyboard focus.
- **Error / Disabled:** Keep Shopify's native semantic states and messaging rather than replacing them with decorative substitutes.

### Navigation

Navigation recedes over immersive imagery while preserving live Shopify behavior. Rilavere v0.1 identity is enforced across routes: desktop uses the primary Logo at a fluid 15-19rem width, mobile uses the 3.8rem primary mark, and the favicon uses that same primary mark. Brand sizing and desktop/mobile visibility come from the globally loaded brand layer rather than homepage-only styling. The homepage desktop navigation supports five top-level destinations—Shop, Collections, Art Finder, The Relief, and Our Story—with 16px Karla labels, an amber active state, and a 15.5px no-wrap compression only between 990px and 1099px. The persistent fixed state retains translucent near-black material; fragment and keyboard focus targets reserve the measured Header height so they are not covered. The combined Rilavere + ORIGINAL lockup is not an ordinary header asset.

### Provenance Seal

The ORIGINAL seal is an independent provenance device used selectively in the compact brand-story band, product authenticity, or packaging contexts. It is intentionally absent from the current homepage Hero. It identifies authentic Rilavere source and must stay visually quieter than the artwork and primary Logo.

### Product and Discovery Rails

Selected Pieces and collection-backed New Arrivals preserve Dawn product data and card behavior. Size × Colour uses an accessible two-tab image rail. Rails never autoplay, expose native touch scrolling, show visible next content, and keep Previous/Next controls disabled at real edges.

### Art Finder

The Art Finder uses three real fieldsets—Subject, Mood, and Format—with button selections and a single result CTA. Live matching remains disabled until the corresponding Shopify metafields and Search & Discovery filters exist. It never fabricates a result count.

### Concept Film

The mid-page film is a full-width 16:9 emotional reset rather than another card group. Its source remains editable in ChatCut, its shipping derivative is silent and optimized, and it downloads/plays only after entering the viewport. It pauses offscreen, provides a Play/Pause control, and gives reduced-motion visitors a poster unless they deliberately start playback. The superseded VITREORA end card is fully covered by the approved Rilavere v0.1 primary Logo treatment.

### Reviews and Trust

Customer Reviews render publicly only when sourced content is supplied; empty guidance belongs to Theme Editor only. The lower trust band uses four accurate Rilavere statements and never impersonates press, clients, awards, or certifications.

### Footer

The global Footer reuses Dawn menus, social links, Markets localization, policy links, app blocks, and dynamic payment icons. Rilavere contributes the light primary Logo and brand description; certification image slots remain empty unless verified assets are configured.

### Named Rules

**The Provenance Independence Rule.** Keep the primary Logo, primary mark, and ORIGINAL seal as distinct identity tools; never turn the combined lockup into the default header.

## Do's and Don'ts

### Do:

- **Do** let real, square artwork photography carry saturation, texture, and visible depth.
- **Do** use Mineral Canvas, Warm-White Surface, and Near-Black Ink for page-scale contrast, with Amber Edge Light reserved for emphasis.
- **Do** use Marcellus for declarations and Karla for navigation, explanation, controls, and commerce.
- **Do** use the primary Logo on desktop across every route, the primary mark on mobile and as the favicon, and the ORIGINAL seal only as independent provenance.
- **Do** preserve visible focus, suitable touch targets, live Shopify data, and a static reduced-motion experience.
- **Do** keep preview imagery inside Theme Editor and local fixtures; hide unresolved conversion cards on the public storefront until valid destinations exist.

### Don't:

- **Don't** fall back to a generic catalog-first homepage or same-size icon-card grid.
- **Don't** introduce rainbow crystal gradients into the interface; saturated color belongs to the artwork.
- **Don't** add rounded card shells, ornamental shadows, or repetitive provenance decoration.
- **Don't** use the combined Rilavere + ORIGINAL lockup as the ordinary header Logo.
- **Don't** invent reviews, certifications, process claims, material claims, or language that turns ORIGINAL into an inventor claim.
- **Don't** layer competing scroll effects or ambient motion over the single composed opening moment.
- **Don't** enable Art Finder matching until Subject, Mood, and Format filters have been configured and tested in Shopify Admin.
