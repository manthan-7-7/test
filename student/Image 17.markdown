---
name: Luminous Indigo
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#464554'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#767586'
  outline-variant: '#c7c4d7'
  surface-tint: '#494bd6'
  primary: '#4648d4'
  on-primary: '#ffffff'
  primary-container: '#6063ee'
  on-primary-container: '#fffbff'
  inverse-primary: '#c0c1ff'
  secondary: '#4953bc'
  on-secondary: '#ffffff'
  secondary-container: '#8792fe'
  on-secondary-container: '#17228f'
  tertiary: '#505b80'
  on-tertiary: '#ffffff'
  tertiary-container: '#68739a'
  on-tertiary-container: '#fefcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#e0e0ff'
  secondary-fixed-dim: '#bdc2ff'
  on-secondary-fixed: '#000767'
  on-secondary-fixed-variant: '#2f3aa3'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#bac5f0'
  on-tertiary-fixed: '#0d1a3c'
  on-tertiary-fixed-variant: '#3a456a'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-padding: 2.5rem
  element-gap: 1.5rem
  section-margin: 5rem
  grid-gutter: 24px
  layout-margin-desktop: 80px
  layout-margin-mobile: 20px
---

## Brand & Style
This design system centers on a high-clarity, optimistic interpretation of futuristic interfaces. It moves away from the traditional "dark tech" aesthetic toward a "Light-Tech" philosophy—utilizing pure white spaces, soft glassmorphism, and vibrant indigo accents to evoke a sense of premium precision and intellectual openness. 

The design style is a hybrid of **Minimalism** and **Glassmorphism**. It prioritizes breathability and "uncongested" layouts, using depth not through heavy shadows, but through subtle tonal layering and translucent materials. The emotional response should be one of effortless sophistication, clarity, and trust.

## Colors
The palette is anchored by a pure white foundation to maximize light and perceived space. The signature indigo (#6366F1) serves as the primary interactive catalyst, providing a sharp, high-energy contrast against the neutral backgrounds.

- **Primary Indigo:** Used for call-to-actions, active states, and critical brand moments.
- **Surface Contrast:** `#F8FAFC` is utilized for secondary containers and section backgrounds to create soft "zones" without introducing heavy visual weight.
- **Typography:** Dark charcoal (#1E293B) ensures AAA accessibility and a professional, grounded reading experience.
- **Accents:** Lighter indigo tints are reserved for hover states and subtle glass borders.

## Typography
This design system exclusively uses **Plus Jakarta Sans** to maintain its modern, friendly, and geometric character. 

The type scale is generous, favoring larger line heights to prevent text density from overwhelming the "free" layout philosophy. Headlines use tighter letter-spacing and heavier weights to provide structural anchors, while body text uses a standard weight for maximum legibility against the white surfaces. Dark charcoal is the default color for all primary text roles to ensure high contrast.

## Layout & Spacing
The layout follows a **Fluid Grid** model designed for maximum "air." By increasing internal padding and margin scales, the design system avoids congestion.

- **Desktop (1440px+):** 12-column grid with 80px side margins and 24px gutters.
- **Tablet (768px - 1439px):** 8-column grid with 40px side margins.
- **Mobile (< 767px):** 4-column grid with 20px side margins.

White space is treated as a functional element. Component containers should utilize generous internal padding (minimum 24px-32px) to allow the "Plus Jakarta Sans" typography to breathe.

## Elevation & Depth
Depth is communicated through **Soft White Glassmorphism** and high-diffusion shadows. 

- **Surface Layering:** The base is pure white (#FFFFFF). Elevated elements use a semi-transparent white fill (e.g., `rgba(255, 255, 255, 0.7)`) with a `20px` backdrop blur.
- **Borders:** Instead of heavy strokes, use a very fine 1px border with a soft indigo tint (`rgba(99, 102, 241, 0.1)`) to define edges.
- **Shadows:** Use "Ambient" shadows—large blur radius (30px-50px), low opacity (4%-8%), and a subtle indigo tint in the shadow color to maintain brand harmony. Avoid black or heavy grey shadows.

## Shapes
The shape language is modern and approachable. A `roundedness` level of `2` (0.5rem base) is applied to standard components, while larger cards and modals scale up to `rounded-xl` (1.5rem) to emphasize the soft, premium feel. This rounding offsets the geometric nature of the typography, creating a balanced, high-end tech aesthetic.

## Components
- **Buttons:** Primary buttons use a solid Indigo (#6366F1) fill with white text. Secondary buttons use a glass background with an indigo border. Hover states should include a slight scale-up (1.02x) and an increase in shadow diffusion.
- **Input Fields:** Use the `#F8FAFC` background with a subtle 1px border. On focus, the border transitions to Primary Indigo with a soft outer glow.
- **Cards:** White glass containers with a 20px backdrop blur and `rounded-xl` corners. Use generous 32px internal padding to ensure content is never cramped.
- **Chips/Badges:** Use low-opacity indigo backgrounds (`rgba(99, 102, 241, 0.1)`) with high-contrast indigo text for a modern, functional look.
- **Navigation:** Top-tier navigation should be a persistent glass-blurred bar that floats above the content, maintaining a clear separation from the background through a subtle bottom stroke.