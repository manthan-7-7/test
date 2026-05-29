---
name: Luminous Future
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#464555'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#00687a'
  on-secondary: '#ffffff'
  secondary-container: '#57dffe'
  on-secondary-container: '#006172'
  tertiary: '#7e3000'
  on-tertiary: '#ffffff'
  tertiary-container: '#a44100'
  on-tertiary-container: '#ffd2be'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb695'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7b2f00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-xl:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 32px
  gutter: 24px
  section-gap: 48px
  card-padding: 24px
---

## Brand & Style

The design system is engineered for a premium, high-performance educational environment. It conveys a sense of clarity, intelligence, and forward-thinking innovation. The brand personality is "Enlightened Tech"—sophisticated and authoritative yet accessible and airy.

The aesthetic follows a **Light Glassmorphism** and **Minimalist** approach. It utilizes frosted glass effects, translucent layers, and vibrant background blurs to create a sense of depth and physical presence without the clutter of traditional skuomorphism. The UI feels like a series of crystalline planes floating in a clean, brightly lit space. High-quality iconography and generous whitespace are prioritized to reduce cognitive load for administrators managing complex data.

## Colors

The palette is anchored by a sophisticated **Electric Indigo** (#4F46E5) that serves as the primary action color. This is supported by a vibrant **Cyan** secondary for data visualization and success states.

The background uses a hierarchy of soft whites and extremely light grays to maintain a "clean-room" aesthetic. Translucency is the key differentiator: surfaces are not solid but rather semi-transparent white fills with a heavy backdrop blur. This allows the primary accent colors to subtly bleed through the interface, creating a dynamic and futuristic atmosphere. Text and icons utilize a high-contrast charcoal for the highest tier of legibility against the light, ethereal backgrounds.

## Typography

This design system uses a dual-font strategy to balance character with utility. **Sora** is the display typeface, chosen for its geometric, futuristic construction and unique personality. It is reserved for headings and large data points to establish a strong, modern brand voice.

**Inter** handles all functional UI elements, body copy, and labels. Its neutral, systematic nature ensures that the administrative interface remains highly readable even when displaying dense information. Use `tight` letter-spacing for headlines and `normal` for body copy. All labels should have a slightly increased weight to maintain hierarchy against the soft glass surfaces.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a heavy emphasis on external margins to create a "floating" effect. The dashboard utilizes a 12-column grid for desktop with 24px gutters.

The spacing rhythm is based on a strict 8px scale. High-level containers (cards) should use 32px of internal padding to maintain the premium, spacious feel. On mobile, the container padding reduces to 16px, and the grid collapses to a single column, though glass surfaces should retain their blurring effects to maintain stylistic consistency. Navigation is handled via a persistent, translucent left-hand sidebar on desktop, which transitions to a bottom-docked glass bar on mobile devices.

## Elevation & Depth

Depth in this design system is created through **Glassmorphism** and **Ambient Shadows** rather than traditional elevation.

1.  **Base Layer:** Soft neutral-white background (#F8FAFC) with subtle radial gradients of the primary color at low opacity (5-10%) in the corners.
2.  **Surface Layer (Cards/Panels):** Semi-transparent white (`rgba(255, 255, 255, 0.7)`) with a `backdrop-filter: blur(16px)`. These panels are defined by a 1px solid border in a more opaque white (`rgba(255, 255, 255, 0.4)`).
3.  **Shadows:** Use extra-diffused shadows with a slight Indigo tint. A standard card shadow should have a 40px blur and 4% opacity, ensuring the elements appear to be floating gently rather than sitting heavily on a surface.
4.  **Interactive States:** When hovered, glass surfaces should increase in opacity and shadow spread to simulate the element moving "closer" to the user.

## Shapes

The shape language is defined by generous, friendly curves that soften the futuristic technicality of the design. 

- **Primary Cards:** Use the `rounded-xl` token (1.5rem / 24px) to create the signature "2xl" look requested. This large radius is essential for the glass panels to feel like polished objects.
- **Buttons and Inputs:** Follow the standard `rounded-md` (0.5rem / 8px) for a balanced, professional look.
- **Chips/Badges:** Use the `rounded-full` (pill) shape to differentiate them from interactive buttons and to emphasize their status as informational metadata.

## Components

### Buttons
Primary buttons use a solid Indigo gradient with a subtle inner glow. Secondary buttons are "Glass Buttons"—semi-transparent with a 1px border. All buttons should have a `transition: all 0.3s ease` for both background-color and shadow spread.

### Cards
Cards are the primary container. They must feature a `1px` border, `24px` corner radius, and `backdrop-filter: blur(16px)`. Headlines inside cards should be Sora Semibold.

### Input Fields
Inputs are minimal: a soft white background with a 1px light-gray border. On focus, the border transitions to the primary Indigo and a subtle outer glow is applied.

### Chips & Badges
Small, pill-shaped elements with low-contrast backgrounds (e.g., light blue for "Active", light amber for "Pending"). Text within chips should be `label-sm` weight 600.

### Sidebar Navigation
The sidebar should be a full-height translucent panel. Active states for nav items use a "soft glow" effect—a subtle indigo background with a 4px vertical bar on the leading edge.

### Progress Indicators
Linear progress bars should be thin (4px) with a rounded track. The filled portion should use a gradient from the primary Indigo to the secondary Cyan to suggest motion and energy.