---
name: Nexus Precision
colors:
  surface: '#f6f9fe'
  surface-dim: '#d7dadf'
  surface-bright: '#f6f9fe'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f9'
  surface-container: '#ebeef3'
  surface-container-high: '#e5e8ed'
  surface-container-highest: '#dfe3e8'
  on-surface: '#181c20'
  on-surface-variant: '#44474d'
  inverse-surface: '#2d3135'
  inverse-on-surface: '#eef1f6'
  outline: '#75777e'
  outline-variant: '#c5c6ce'
  surface-tint: '#4f5e7f'
  primary: '#00030f'
  on-primary: '#ffffff'
  primary-container: '#0b1d3a'
  on-primary-container: '#7585a8'
  inverse-primary: '#b6c7ec'
  secondary: '#005db7'
  on-secondary: '#ffffff'
  secondary-container: '#64a1ff'
  on-secondary-container: '#003670'
  tertiary: '#0d0100'
  on-tertiary: '#ffffff'
  tertiary-container: '#3b0f00'
  on-tertiary-container: '#e45817'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#b6c7ec'
  on-primary-fixed: '#091b38'
  on-primary-fixed-variant: '#374766'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#a9c7ff'
  on-secondary-fixed: '#001b3d'
  on-secondary-fixed-variant: '#00468c'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb59a'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#802a00'
  background: '#f6f9fe'
  on-background: '#181c20'
  surface-variant: '#dfe3e8'
typography:
  hero-h1:
    fontFamily: Plus Jakarta Sans
    fontSize: 58px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  section-h2:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.15em
  button-text:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '600'
    lineHeight: '1.0'
  hero-h1-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  section-h2-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.3'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
  section-padding: 100px
---

## Brand & Style

The design system is engineered for a tech-forward enterprise that balances high-velocity innovation with institutional reliability. The aesthetic is **Corporate / Modern** with a focus on high-density information clarity and systematic precision. 

The visual language communicates authority through deep architectural blues, punctuated by high-energy accents that guide user intent. The user experience should feel intentional, frictionless, and robust, evoking a sense of "technological mastery." Motion is utilized not for decoration, but to provide functional feedback and reinforce the hierarchy of information.

## Colors

This design system utilizes a structured hierarchical palette. **Deep Navy** serves as the anchor for structural elements like headers and hero backgrounds, providing a sense of stability. **Royal Blue** and **Sky Blue** handle primary and secondary interactions respectively, creating a clear interactive spectrum.

The **Vivid Orange** is reserved strictly for high-priority calls to action and section labels to maximize visual pop against the cooler primary tones. Surface colors alternate between **Pure White** and **Light Gray-Blue** to define content boundaries without the need for heavy line-work.

## Typography

The typography system pairs **Plus Jakarta Sans** (chosen for its modern, tech-centric geometric forms) for headings with **Inter** for functional body text. 

Headings use tight tracking and bold weights to establish a strong "editorial" presence. Body copy is optimized for legibility with generous line heights. Section labels utilize an uppercase, tracked-out style in Vivid Orange to act as navigational anchors. On mobile devices, heading sizes scale down aggressively to ensure no more than 3-4 words per line, maintaining readability in narrow viewports.

## Layout & Spacing

The design system employs a **Fluid Grid** model with a 12-column structure for desktop and a 4-column structure for mobile. Content is constrained to a 1280px max-width container to ensure line lengths remain readable on ultra-wide monitors.

A strict 8px base grid governs all spatial relationships. Section vertical padding is generous (100px) to allow the technical content "room to breathe," reinforcing the minimalist and professional character of the brand. Transitions between sections should utilize the alternating background colors (White and Light Gray-Blue) to create clear visual chapters.

## Elevation & Depth

This design system uses **Tonal Layers** supplemented by **Ambient Shadows** to define hierarchy. 

1. **Surface Level:** Pure White (#FFFFFF) or Light Gray-Blue (#F4F7FC).
2. **Interactive Level (Cards):** These sit at a low elevation by default with a subtle 1px border (#E8F0FE). On hover, they transition to a high-elevation state using a soft, diffused navy-tinted shadow (0px 15px 30px rgba(11, 29, 58, 0.08)) and a -4px Y-axis translation.
3. **Fixed Level (Navbar):** Uses a solid Deep Navy background with zero transparency to signify a "grounded" navigation experience.

## Shapes

The shape language is defined as **Rounded**, utilizing a 0.5rem (8px) base radius for all standard components. This strikes a balance between the precision of sharp corners and the approachability of fully rounded forms. Large containers and cards should utilize `rounded-lg` (16px) to soften the overall layout, while small elements like tags or checkboxes should stick to the base 8px radius.

## Components

### Buttons
- **Primary:** Royal Blue background, White text, 8px radius. Subtle brightness increase on hover.
- **CTA:** Vivid Orange background, White text. Reserved for high-conversion moments.
- **Secondary:** Transparent background with a 2px Royal Blue border.

### Cards
Cards are the primary content vessel. They must feature a white background and 16px corner radius. The "lift" effect on hover is mandatory to provide tactile feedback in the digital environment.

### Form Fields
Inputs use the Light Gray-Blue (#F4F7FC) for the background with a 1px border that shifts to Royal Blue on focus. Labels follow the `label-caps` typography style.

### Lists & Navigation
Navigation items in the Navbar use white text with a Sky Blue underline effect on hover. Lists should utilize custom Vivid Orange bullet points or icons to maintain brand consistency.

### Additional Components
- **Data Tables:** High-density, using Midnight Blue headers and Ice Blue alternating row stripes.
- **Tech Chips:** Small, Pill-shaped (rounded-xl) tags using Ice Blue background and Royal Blue text for categorizing technical stacks or services.