---
name: Vedaleo LMS
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#464554'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#767586'
  outline-variant: '#c7c4d7'
  surface-tint: '#494bd6'
  primary: '#4648d4'
  on-primary: '#ffffff'
  primary-container: '#6063ee'
  on-primary-container: '#fffbff'
  inverse-primary: '#c0c1ff'
  secondary: '#8127cf'
  on-secondary: '#ffffff'
  secondary-container: '#9c48ea'
  on-secondary-container: '#fffbff'
  tertiary: '#904900'
  on-tertiary: '#ffffff'
  tertiary-container: '#b55d00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#07006c'
  on-primary-fixed-variant: '#2f2ebe'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0051'
  on-secondary-fixed-variant: '#6900b3'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#703700'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1440px
  sidebar-width: 280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system for this product is centered on the concept of "Luminous Intelligence." It targets high-end educational institutions and independent educators who require a workspace that feels both technologically advanced and mentally calming. The aesthetic is **Modern Minimalist with a Glassmorphic finish**, emphasizing clarity, depth, and a sense of "air" within the interface.

The emotional response should be one of focused serenity. By utilizing semi-transparent surfaces and a restrained color palette, the UI recedes into the background, allowing course content and student data to take center stage. The "Vedabot" AI assistant should be integrated as a persistent but non-intrusive floating presence, utilizing soft glows rather than robotic metaphors to signal its futuristic nature.

## Colors
The palette is anchored by a **Crisp White** base and a very light cool-gray background to provide contrast for glass elements. 
- **Primary (Electric Blue):** Used for primary actions, progress indicators, and active navigation states.
- **Secondary (Soft Purple):** Reserved for AI-driven insights (Vedabot) and advanced analytics.
- **Surface Colors:** Pure white (`#FFFFFF`) with varying levels of opacity (80-90%) for glass effects.
- **Borders:** Extremely thin, low-contrast grays (`#E2E8F0`) to define boundaries without adding visual noise.
- **Data Visualization:** A spectrum of vibrant, semi-transparent gradients moving from Electric Blue to Soft Purple to denote growth and intelligence.

## Typography
The typography strategy employs three distinct typefaces to balance character and utility:
1. **Hanken Grotesk (Headlines):** A sharp, contemporary grotesque that feels premium and "tech-forward." Use for page titles and section headers.
2. **Manrope (Body):** Chosen for its exceptional readability and geometric balance. Used for all long-form text, student feedback, and course descriptions.
3. **Geist (Labels/Data):** A technical, monospaced-influenced sans-serif used for metadata, data tables, and the Vedabot interface to evoke a sense of precision.

Maintain high contrast for all text against glass surfaces. Headlines should use a slight negative letter-spacing to appear tighter and more "editorial."

## Layout & Spacing
This design system utilizes a **Fixed Sidebar + Fluid Content** model. 
- **The Sidebar:** Remains anchored to the left, acting as a glass pylon with a constant width. 
- **Content Area:** Uses a 12-column grid system with generous 24px gutters. 
- **Whitespace:** Elements are given significant breathing room (using `stack-lg`) to prevent the "dense dashboard" feel common in legacy LMS platforms.
- **Mobile Adaptation:** On mobile devices, the sidebar collapses into a bottom navigation bar or a glass-blurred hamburger overlay. Cards transition from multi-column to a single-stack layout.

## Elevation & Depth
Depth is achieved through **Backdrop Blurs and Tonal Stacking** rather than traditional heavy shadows.
- **Level 1 (Base):** The light gray background.
- **Level 2 (Panels):** Semi-transparent white (`rgba(255, 255, 255, 0.7)`) with a 20px backdrop-filter blur.
- **Level 3 (Popovers/Modals):** Pure white with a very soft, high-diffusion "ambient glow" shadow (Color: Primary 10%, Blur: 40px).
- **Vedabot:** Features a distinctive "Aura" glot�%H�ٝ[�[���X�ۙ\�KX��ܙY�]\����]�Y��\��X�]�H���\��[�˂���ܙ\��ۈ[[]�]Y[[Y[����[�H\��Y�]H
L	H�X�]JH�ܙX]HH��X�[\�Y�Y��Y��X�ۈHY�\˂�����\\H�\H[��XY�H\��Z[�]Y�H
��\\�T��[�Y�[�Y]�J����H
���\�Ί��\�H��[�YL�
\�[JH܈��[�YL�
K�\�[JH�]���HH��Y[�K[�\���XT��Y[��H
���]ۜΊ���[H��[�Y
[\�\Y
H�܈�[X\�HX�[ۜ��\�[��Z\�[H���H��X�\�[[[Y[�˂�H
��[�]�Y[Ί���ٝH��[�Y
��[�Y[�
H�XZ[�Z[�H�ٙ\��[ۘ[�[[��K��H
���YX��]�]\����H\��X��\��H�]H�ZY[[ܜ�\�ܘYY[��[]�Y���Y�H\�[��[�\�X�[ۋ�������\ۙ[�H
���]ۜΊ���[X\�H�]ۜ�\�HH��Y[X��X��YHܘYY[���X�ۙ\�H�]ۜ�\�HH�\��[[ܜX��[H�]H[��ܙ\��[�]ۜ��X]\�HH�X�H�Y��ۈݙ\���H
���\���\�Ί��H�Yۘ]\�H��\ۙ[���]H	H�X�]K\�]H�ܙ\���\����X]�H�Y��˂�H
���YX��\��\�[����H��][��ܘ�[�H���K\�Y��ܛ�\���[�X�]�K]^[��[��H�\��[�[�]H�Z\�Y�۝\�Z[�[\�[H�XY�]�܈�RH[��[�Ȉ���\��\˂�H
��]HX�\Ί�����\�[H�����]���\�X�[[�\ˈ[\��][������\�HH�H�X�]H�[X\�H��܈[��܈Y�X�[]K�XY\��\�H[�X�[\�X�Z\���H
���\���]\Ί��Y�\�]\�][ۈ^ۈ��\�]\�][ۈ�X��ܛ�[�[�
K�ˋ�X�]�H�\�Y\ܙY[�^ۈHL	HܙY[��X��ܛ�[�
K��H
���]�Y�][ێ���X�ۋ[Y�YX�\��]X�[ˈX�]�H�]\�\�HH����[�X�]܈��%H�X[�\�X�[�\�]\X\����H[Z][��Y����HHY�Y�K��H
��[�]�Y[Ί��Z[�[X[\�����X��ܛ�[��[[�[���\�Y�ۈ���\�^H�Z[�H�X�H[��\����وH�[X\�H��܋