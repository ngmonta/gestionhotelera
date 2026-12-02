---
name: Aetheria Hospitality System
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#3c494d'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#6c797d'
  outline-variant: '#bbc9cd'
  surface-tint: '#00687a'
  primary: '#00687a'
  on-primary: '#ffffff'
  primary-container: '#00c5e5'
  on-primary-container: '#004d5b'
  inverse-primary: '#38d8f8'
  secondary: '#006398'
  on-secondary: '#ffffff'
  secondary-container: '#5bb8fe'
  on-secondary-container: '#00476e'
  tertiary: '#00668a'
  on-tertiary: '#ffffff'
  tertiary-container: '#3dc0fb'
  on-tertiary-container: '#004b68'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#abedff'
  primary-fixed-dim: '#38d8f8'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5c'
  secondary-fixed: '#cce5ff'
  secondary-fixed-dim: '#93ccff'
  on-secondary-fixed: '#001d31'
  on-secondary-fixed-variant: '#004b73'
  tertiary-fixed: '#c4e7ff'
  tertiary-fixed-dim: '#7bd0ff'
  on-tertiary-fixed: '#001e2c'
  on-tertiary-fixed-variant: '#004c69'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.03em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.06em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  spacing-3xs: 0.125rem
  spacing-2xs: 0.25rem
  spacing-xs: 0.5rem
  spacing-sm: 0.75rem
  spacing-md: 1rem
  spacing-lg: 1.5rem
  spacing-xl: 2rem
  spacing-2xl: 3rem
  spacing-3xl: 4rem
  spacing-4xl: 6rem
  gutter-mobile: 1rem
  gutter-tablet: 1.5rem
  gutter-desktop: 2rem
  container-max: 80rem
---

## Brand & Style
This design system pairs the serenity and crystalline atmosphere of premium tropical resorts with a cutting-edge Web 3.0 visual language. Designed specifically for next-generation hotel booking and management platforms, it creates an immersive, frictionless experience where rich hospitality imagery lives seamlessly behind layered glass interfaces.

The aesthetic philosophy centers on subtle glassmorphism: multi-layered translucent surfaces (`backdrop-filter: blur`), subtle micro-gradient borders that simulate light refraction on glass, and luminous cyan/sky-blue focal accents. The system evokes feelings of refined calm, breezy escapism, and absolute operational clarity, catering both to luxury vacationers looking for an intuitive reservation journey and hospitality professionals requiring high-density operational data dashboards.

The light color mode creates an open, airy daytime resort atmosphere, elevating glowing glass panels against crisp, luminous backgrounds.

## Colors
The palette balances vibrant coastal blues with deep oceanic anchors and bright luminous surfaces for a sophisticated daytime resort aesthetic:

- **Primary Cyan (`#00C5E5`):** The electric beacon of the interface, driving key calls-to-action, search triggers, highlights, and active states.
- **Secondary Ocean Blue (`#0284C7`):** Adds depth and contrast to interactive components, primary button hover states, and key navigational landmarks.
- **Tertiary Sky Blue (`#38BDF8`):** Serves as ambient glows, gradient complements, and soft interactive indicators.
- **Deep Navy Neutral (`#0F172A`):** The foundational dark base for surfaces, offering rich contrast for glowing glass elements and high-legibility text.
- **Glass & Surface Tokens:**
  - Base Glass: `rgba(15, 23, 42, 0.08)` with a `20px` to `32px` blur for desktop dashboards and floating reservation widgets.
  - Border Sheen: Linear gradients from `rgba(255, 255, 255, 0.6)` to `rgba(0, 197, 229, 0.25)`.
  - Ambient Shadow Tint: Deep luminous cyan glows and soft shadows (`rgba(0, 0, 0, 0.1)`) to anchor floating elements in light mode.

## Typography
Plus Jakarta Sans delivers crisp geometric geometry combined with humanist softness, making it suitable for modern hospitality booking interfaces.

Headlines employ tight tracking (`-0.02em` to `-0.03em`) and medium-to-bold weights to guarantee legible authority over shifting photographic imagery and translucent glass panes. Body text stays strictly at regular (`400`) weight with generous line heights to avoid visual tension over saturated resort backdrops. Small utility labels and booking criteria utilize semi-bold uppercase treatment with expanded tracking (`0.06em`) for rapid scanning across forms and availability tables.

## Layout & Spacing
The layout follows a fluid 12-column grid anchored by generous outer breathing room, ensuring hero visuals have ample visibility behind interactive glass modules:

- **Desktop (>= 1200px):** 12-column grid, max container width `80rem` (1280px), centered with `2rem` gutters. Glass overlays (e.g., booking widgets, reservation bars) can span 8-12 columns or float freely as split-screen panels over imagery.
- **Tablet (768px - 1199px):** 8-column layout with `1.5rem` gutters. Floating search modules shift from horizontal pills to structured two-row cards.
- **Mobile (< 768px):** 4-column layout with `1rem` margins. Complex horizontal search docks reflow into a clean stacked sheet or collapsible bottom tray with backdrop blur.

Spacing scales along a consistent 4px/8px rhythm. Generous vertical padding (`3rem` to `6rem`) separates content sections, sustaining an airy, high-end resort feel.

## Elevation & Depth
Elevation in light mode is constructed via optical refraction, layered translucency, and luminous rim lighting against bright backgrounds:

- **Layer 0 (Base Media Canvas):** Full-bleed imagery, rich photography, or subtle ambient blue radial gradients (`rgba(0, 197, 229, 0.04)` to `rgba(2, 132, 199, 0.02)`).
- **Layer 1 (Glass Container Panels):** Translucent background `rgba(255, 255, 255, 0.75)`, hardware-accelerated `backdrop-filter: blur(24px) saturate(180%)`, and a 1px border rendered as a gradient: `linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(0, 197, 229, 0.2) 100%)`. Ambient shadow: `0 20px 40px -15px rgba(0, 0, 0, 0.1)`.
- **Layer 2 (Interactive Floating Modules & Menus):** Navigation bars, search bars, and dropdown menus use `rgba(255, 255, 255, 0.9)`, `backdrop-filter: blur(32px)`, and deeper drop shadows `0 25px 50px -12px rgba(0, 0, 0, 0.15)`.
- **Layer 3 (Modals & Overlays):** Full backdrop scrim with `rgba(15, 23, 42, 0.35)` and `backdrop-filter: blur(12px)`. Modal cards sit with high-specular glass borders and a slight top rim-light (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8)`).

## Shapes
A pill-shaped curvature model (`roundedness: 3`) establishes the soft, organic, and futuristic aesthetic of this design system:

- Buttons, tags, category pills, and search docks utilize full pill borders (`border-radius: 9999px`).
- Major cards, reservation modules, and dialogs apply large corner radii (`2rem` / `32px` on desktop, scaled to `1.25rem` / `20px` on mobile screens).
- Sub-elements within cards (form inputs, segmented tabs, and room selector items) use `1rem` (16px) radii to maintain proportional harmony with their parent surfaces.

## Components

### Buttons
- **Primary Action (Search / Book Now):** Fully pill-shaped (`9999px`), solid Cyan (`#00C5E5`) to Ocean Blue (`#0284C7`) linear gradient fill, white bold text (`label-lg`), and an electric cyan glow on hover (`box-shadow: 0 10px 25px -5px rgba(0, 197, 229, 0.3)`).
- **Secondary (Glass):** `rgba(255, 255, 255, 0.8)` background, 1px border `rgba(0, 197, 229, 0.3)`, dark text. On hover, transitions to enhanced translucency with an ambient glow.
- **Icon / Pagination Buttons:** Circular glass nodes (`44px` diameter), subtle border, holding centered chevron icons in cyan.

### Reservation Bar & Search Dock
- Pill-shaped compound bar floating horizontally across the hero fold.
- Divided into modular segments (Guests, Check-In, Check-Out) separated by hairline dividers (`1px solid rgba(0, 0, 0, 0.08)`).
- The rightmost slot houses the primary pill "Search" button, flush against the inner edge with balanced padding.

### Cards (Hotel, Suite & Amenity)
- Glass backing (`backdrop-filter: blur(20px)`, `rgba(255, 255, 255, 0.75)`).
- Seamless interior padding (`1.5rem`), featuring an integrated high-aspect photography container with `rounded-xl` internal corners.
- Hover interaction: A smooth `-4px` Y-axis elevation lift and an energized gradient border pulse using the primary cyan token.

### Input Fields & Selectors
- Pill or rounded container (`1rem`), semi-translucent light fill (`rgba(255, 255, 255, 0.6)`), and crisp dark placeholder text.
- Focus state: Outline expands to a 2px stroke tinted with `#00C5E5` and an inner soft diffuse glow (`rgba(0, 197, 229, 0.2)`).

### Chips & Badges
- Ultra-compact pill components (`padding: 4px 12px`).
- Translucent cyan tint (`rgba(0, 197, 229, 0.1)`) with vivid cyan text and a fine border for highlights such as "Ocean View", "All Inclusive", or "Verified Web3 Reservation".