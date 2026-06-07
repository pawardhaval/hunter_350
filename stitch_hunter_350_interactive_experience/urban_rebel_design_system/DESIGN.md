---
name: Urban Rebel Design System
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#e6bdbb'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#ad8886'
  outline-variant: '#5d3f3e'
  surface-tint: '#ffb3b1'
  primary: '#ffb3b1'
  on-primary: '#680011'
  primary-container: '#e31837'
  on-primary-container: '#fffaf9'
  inverse-primary: '#bf0029'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#747373'
  on-tertiary-container: '#fdfaf9'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad8'
  primary-fixed-dim: '#ffb3b1'
  on-primary-fixed: '#410007'
  on-primary-fixed-variant: '#92001d'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-xl:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '900'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '900'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Archivo Narrow
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Archivo Narrow
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  section-desktop: 120px
  section-mobile: 64px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
---

## Brand & Style

The design system is engineered to capture the "Urban Rebel" spirit of the Royal Enfield Hunter 350. It targets a youthful, city-dwelling demographic that values both heritage and modern performance. The aesthetic is a fusion of **Modern Automotive Noir** and **Tactile Minimalism**.

The UI evokes a sense of rugged sophistication—dark, moody environments punctuated by high-energy accents. We utilize a combination of **Glassmorphism** for interface overlays to maintain depth without losing the background context of high-resolution machine photography, and **Corporate/Modern** structural discipline to ensure the premium nature of the brand is preserved. The result is an interface that feels as mechanical and precise as the bike itself.

## Colors

The palette is anchored in deep, cinematic blacks to mirror the "Dapper Ash" and "Factory Black" finishes of the Hunter 350.

- **Primary (Royal Enfield Red):** Used exclusively for high-priority calls to action, performance metrics, and critical brand moments.
- **Secondary (Matte Black):** The primary surface color for containers and cards.
- **Tertiary (Deep Charcoal):** The canvas/background color, providing a subtle contrast against secondary surfaces.
- **Neutral (Off-White):** Used for typography and iconography to ensure maximum legibility against dark backgrounds.
- **Surface Accents:** Low-opacity red tints are used for hover states and subtle highlights to maintain the "rebel" energy without overwhelming the user.

## Typography

The typography strategy leverages an industrial, high-impact hierarchy. 

**Montserrat** is used for headlines to convey power and geometric stability. For the largest display sizes, we use heavy weights with tight tracking to mimic automotive badging. **Archivo Narrow** serves as the body face; its condensed nature allows for technical specifications and feature descriptions to feel efficient and modern. **JetBrains Mono** is introduced for labels and technical data points (e.g., CC, Torque, RPM) to reinforce the precision-engineering narrative.

## Layout & Spacing

The design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. 

The layout philosophy emphasizes "Breathing Room" for the product photography. Content blocks are often offset to create a dynamic, asymmetric rhythm that mirrors the agility of the Hunter 350. Spacing follows a strict 8px base unit. Sections are separated by large vertical gaps to allow high-performance visuals to take center stage.

## Elevation & Depth

Depth is created through **Layered Transparency** rather than traditional shadows.

1.  **Base Layer:** The Deep Charcoal (#121212) canvas.
2.  **Surface Layer:** Matte Black (#1A1A1A) cards with subtle 1px inner borders (Off-White at 10% opacity) to define edges.
3.  **Overlay Layer:** Glassmorphism is applied to spec sheets and navigation bars. Use a `backdrop-filter: blur(20px)` combined with a semi-transparent dark fill.
4.  **Active Layer:** Interactions trigger a "glow" effect rather than an elevation lift, using the primary red at low opacity to suggest energy.

## Shapes

The shape language is **Soft (0.25rem)**. We avoid fully sharp corners to reflect the machined curves of the fuel tank and frame, but we avoid large radii to maintain a "rugged" and "technical" look. 

- **Interactive Elements:** Buttons use the base `0.25rem` radius.
- **Feature Cards:** Use `rounded-lg` (0.5rem) for a slightly softer feel that frames bike components elegantly.
- **Imagery:** Hero images are strictly sharp-edged to dominate the screen, while gallery thumbnails use the base roundedness.

## Components

- **Primary Buttons:** Solid Royal Enfield Red with Off-White text. No icons unless they represent "Action" (e.g., a "Book Test Ride" arrow). Transitions should be a rapid 150ms color shift.
- **Glass Cards:** Semi-transparent containers for technical specs. They must use a thin, light border to separate them from the bike imagery behind them.
- **Feature Chips:** Small, outlined tags using JetBrains Mono for quick attributes (e.g., "350cc", "Dual Channel ABS").
- **Input Fields:** Bottom-border only (minimalist style) for lead forms, turning Red on focus.
- **Comparison List:** A high-contrast list where technical specs are aligned to a central axis, emphasizing the "Performance" aspect of the UI.
- **Interactive Hotspots:** Pulsing Red rings placed over bike photos that, when clicked, open glassmorphic spec overlays.