---
name: Luminous Academy
colors:
  surface: '#fdf7ff'
  surface-dim: '#ded6f3'
  surface-bright: '#fdf7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f1ff'
  surface-container: '#f2ebff'
  surface-container-high: '#ece4ff'
  surface-container-highest: '#e7defb'
  on-surface: '#1d192d'
  on-surface-variant: '#4b4738'
  inverse-surface: '#322d43'
  inverse-on-surface: '#f5eeff'
  outline: '#7c7766'
  outline-variant: '#cdc6b3'
  surface-tint: '#6e5e0d'
  primary: '#6e5e0d'
  on-primary: '#ffffff'
  primary-container: '#fde68a'
  on-primary-container: '#776617'
  inverse-primary: '#dcc66e'
  secondary: '#765469'
  on-secondary: '#ffffff'
  secondary-container: '#fdd0ea'
  on-secondary-container: '#79576c'
  tertiary: '#605f53'
  on-tertiary: '#ffffff'
  tertiary-container: '#ebe7d7'
  on-tertiary-container: '#69675b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#f9e287'
  primary-fixed-dim: '#dcc66e'
  on-primary-fixed: '#221b00'
  on-primary-fixed-variant: '#534600'
  secondary-fixed: '#ffd8ed'
  secondary-fixed-dim: '#e5bad3'
  on-secondary-fixed: '#2c1325'
  on-secondary-fixed-variant: '#5c3d51'
  tertiary-fixed: '#e6e3d3'
  tertiary-fixed-dim: '#cac7b8'
  on-tertiary-fixed: '#1c1c13'
  on-tertiary-fixed-variant: '#48473c'
  background: '#fdf7ff'
  on-background: '#1d192d'
  surface-variant: '#e7defb'
typography:
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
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
    lineHeight: '1.4'
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 40px
  gutter: 24px
  margin-sm: 16px
  margin-md: 32px
  margin-lg: 64px
---

## Brand & Style

This design system embodies a "Soft Academic" aesthetic, blending the intellectual rigor of a premium educational institution with the ethereal qualities of Premium Glassmorphism. The visual language is designed to feel welcoming, prestigious, and serene—aimed at students, educators, and lifelong learners who value a focused yet beautiful digital environment.

The style leverages translucent surfaces, deep background blurs (30px+), and ultra-fine white borders to create a sense of depth and lightness. The atmosphere is quiet and intentional, evoking the feeling of a sunlit study hall at dawn.

**Key Visual Principles:**
- **Luminosity:** Elements should feel like they are glowing softly or catching light.
- **Translucency:** Information is layered over organic, pastel gradients to maintain context and warmth.
- **Precision:** While the colors are soft, the typography and layout remain structured and authoritative.

## Colors

The palette is rooted in a triad of warm, airy tones. The primary Pastel Yellow provides a cheerful, intellectual energy, while the Misty Pink adds a layer of sophistication and softness.

- **Primary (Pastel Yellow):** Used for highlights, active states, and focus elements.
- **Secondary (Misty Pink):** Used for decorative elements, gradients, and secondary accents.
- **Tertiary (Soft Cream):** The base surface color, often used at varying opacities for glass cards.
- **Neutral (Deep Slate):** A high-contrast, slightly desaturated purple-tinted grey for typography to ensure readability against light backgrounds.

**Gradient Strategy:** Backgrounds should utilize large, soft radial gradients mixing the primary and secondary colors at low saturation to provide the "canvas" for glassmorphism.

## Typography

The typography system pairs a classic, high-contrast serif with a clean, contemporary sans-serif.

- **Playfair Display (Headlines):** Brings a literary and authoritative feel. It should be used for page titles and significant section headers.
- **Plus Jakarta Sans (Body & UI):** Ensures maximum legibility for long-form educational content and functional UI elements. The generous x-height and open counters keep the interface feeling modern and accessible.

**Styling Notes:** Use tight letter spacing for large headlines and increased tracking (5%) for uppercase labels to maintain an "academic" document feel.

## Layout & Spacing

The design system utilizes a **fixed-width centered grid** for desktop to mimic the focused layout of an academic paper or a luxury portfolio.

- **Desktop (1440px+):** 12-column grid, 1120px max-width, 24px gutters.
- **Tablet (768px - 1024px):** 8-column fluid grid with 40px side margins.
- **Mobile (<768px):** 4-column fluid grid with 20px side margins.

Spacing follows an 8px base unit. Heavy use of whitespace (margin-lg) between major sections is encouraged to prevent visual clutter and maintain the "Premium" feel.

## Elevation & Depth

Hierarchy is established through transparency levels and backdrop filters rather than traditional shadows.

1.  **Level 0 (Base):** Subtle pastel radial gradients.
2.  **Level 1 (Surface):** Glass cards with 60% opacity Cream, 30px backdrop blur, and a 1px solid white border at 40% opacity.
3.  **Level 2 (Floating):** Higher opacity (80%), 40px backdrop blur, and a soft, wide-spread shadow (0px 20px 40px rgba(74, 69, 92, 0.08)).

This "stacked glass" approach ensures that even with multiple layers, the interface feels light and cohesive.

## Shapes

The shape language is consistently rounded to reinforce the "soft" brand personality.

- **Cards & Modals:** Use `rounded-xl` (1.5rem) to create a friendly, organic frame.
- **Buttons & Inputs:** Use `rounded-lg` (1rem) for a modern, tactile feel.
- **Status Tags/Chips:** Use pill shapes (full radius) to distinguish them from functional buttons.

Avoid sharp 90-degree angles entirely to maintain the approachable, premium aesthetic.

## Components

### Buttons
- **Primary:** Solid Pastel Yellow background with Deep Slate text. `rounded-lg`. Subtle glow effect on hover.
- **Secondary:** Glassmorphic (Cream 40% opacity) with a 1px white border.
- **Icon Buttons:** Circular glass containers.

### Cards
- **Glass Cards:** The signature component. Always feature a 1px inner white border and significant padding (32px).
- **Interactive Cards:** Increase the border opacity and shadow depth on hover to provide clear feedback.

### Input Fields
- Semi-transparent Cream background with a soft inner shadow to look "recessed." Use Playfair Display for the input text and Plus Jakarta Sans for the labels.

### Chips & Badges
- Small, pill-shaped elements using the Misty Pink color at 20% opacity with a 100% opacity Pink border for a "pressed" look.

### Navigation Bar
- A floating "dock" style bar at the top of the viewport. Maximum glass effect (deep blur) with high-contrast text and a subtle divider line at the bottom.