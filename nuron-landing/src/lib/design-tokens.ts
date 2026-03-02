/**
 * ============================================================
 * ODONTOFLOW DESIGN SYSTEM — Design Tokens
 * ============================================================
 * Based on analysis of https://nuron.framer.website
 *
 * Purpose: Modern SaaS / AI automation product landing page
 * Tone:    Professional, solution-focused, trust-building
 * Goals:   Clarity, conversion, information hierarchy
 * ============================================================
 */

// ─── COLOR TOKENS ────────────────────────────────────────────
export const colors = {
  /** Azul médio principal — primary brand CTA, links, active states */
  primary: "#336290",
  /** Azul profundo — headings, hero backgrounds, dark sections */
  secondary: "#194175",
  /** Azul claro — accents, badges, highlights */
  accent: "#B5E0F0",
  /** Pure white — main page background */
  backgroundMain: "#FFFFFF",
  /** Soft off-white with blue tint — alternating section backgrounds */
  backgroundSections: "#F0F7FA",
  /** Near-black — primary text */
  neutralDark: "#0F0D1A",
  /** Muted gray — secondary / body text */
  neutralMid: "#6B7280",
  /** Pale gray — borders, dividers, disabled states */
  neutralLight: "#E5E7EB",
  /** Success green */
  success: "#10B981",
  /** Warning amber */
  warning: "#F59E0B",
  /** Error red */
  error: "#EF4444",
  /** Surface card white with slight warmth */
  cardSurface: "#FAFAFE",
  /** Gradient: hero / CTA backgrounds */
  gradientStart: "#336290",
  gradientEnd: "#B5E0F0",
} as const;

// ─── TYPOGRAPHY TOKENS ───────────────────────────────────────
export const typography = {
  fontFamily: {
    sans: "'Inter', 'Geist', system-ui, -apple-system, sans-serif",
    mono: "'Geist Mono', 'Fira Code', monospace",
  },
  scale: {
    /** Hero headline — desktop */
    h1: {
      size: "clamp(2.5rem, 5vw, 4.5rem)", // 40px → 72px
      weight: 700,
      lineHeight: 1.08,
      letterSpacing: "-0.02em",
    },
    /** Section titles */
    h2: {
      size: "clamp(1.875rem, 3.5vw, 3rem)", // 30px → 48px
      weight: 700,
      lineHeight: 1.15,
      letterSpacing: "-0.015em",
    },
    /** Sub-section / card titles */
    h3: {
      size: "clamp(1.25rem, 2vw, 1.5rem)", // 20px → 24px
      weight: 600,
      lineHeight: 1.3,
      letterSpacing: "-0.01em",
    },
    /** Body copy */
    body: {
      size: "1rem", // 16px
      weight: 400,
      lineHeight: 1.6,
      letterSpacing: "0em",
    },
    /** Large body / lead text */
    bodyLg: {
      size: "1.125rem", // 18px
      weight: 400,
      lineHeight: 1.7,
      letterSpacing: "0em",
    },
    /** Small captions, labels */
    caption: {
      size: "0.75rem", // 12px
      weight: 500,
      lineHeight: 1.5,
      letterSpacing: "0.05em",
    },
    /** Overline / section labels (e.g., "SEAMLESS CREATION") */
    overline: {
      size: "0.75rem",
      weight: 600,
      lineHeight: 1.5,
      letterSpacing: "0.12em",
      textTransform: "uppercase" as const,
    },
    /** Button text */
    button: {
      size: "0.9375rem", // 15px
      weight: 600,
      lineHeight: 1,
      letterSpacing: "0.01em",
    },
  },
} as const;

// ─── SPACING SYSTEM ──────────────────────────────────────────
export const spacing = {
  /** Base unit — all spacing derives from 8px grid */
  base: 8,
  /** Token map (multiply by base) */
  tokens: {
    xs: "0.25rem",   // 4px
    sm: "0.5rem",    // 8px
    md: "1rem",      // 16px
    lg: "1.5rem",    // 24px
    xl: "2rem",      // 32px
    "2xl": "3rem",   // 48px
    "3xl": "4rem",   // 64px
    "4xl": "6rem",   // 96px
    "5xl": "8rem",   // 128px
  },
  /** Vertical padding for each section (top + bottom) */
  sectionPadding: {
    desktop: "6rem",   // 96px
    tablet: "4rem",    // 64px
    mobile: "3rem",    // 48px
  },
  /** Horizontal page margins */
  pageMargin: {
    desktop: "2rem",
    mobile: "1rem",
  },
  /** Gap inside component groups */
  innerComponent: {
    tight: "0.5rem",   // 8px  — icon + label
    normal: "1rem",    // 16px — card internal
    loose: "1.5rem",   // 24px — between cards
    section: "2.5rem", // 40px — between sub-blocks in a section
  },
} as const;

// ─── LAYOUT ──────────────────────────────────────────────────
export const layout = {
  gridType: "12-column responsive grid",
  maxWidth: "1280px",
  containerPadding: "1.5rem",
  gutters: {
    desktop: "2rem",
    tablet: "1.5rem",
    mobile: "1rem",
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
} as const;

// ─── BORDER RADIUS ───────────────────────────────────────────
export const radii = {
  buttons: "0.75rem",      // 12px
  cards: "1rem",           // 16px
  inputFields: "0.5rem",   // 8px
  badges: "9999px",        // pill
  images: "1rem",          // 16px
  modals: "1.5rem",        // 24px
} as const;

// ─── SHADOWS ─────────────────────────────────────────────────
export const shadows = {
  /** Default card resting shadow */
  card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
  /** Card hover state */
  cardHover: "0 10px 25px rgba(51,98,144,0.15), 0 4px 10px rgba(0,0,0,0.05)",
  /** Elevated elements — modals, dropdowns */
  elevated: "0 20px 40px rgba(0,0,0,0.12)",
  /** Subtle inner shadow for inputs */
  inputFocus: "0 0 0 3px rgba(51,98,144,0.15)",
  /** CTA button glow */
  buttonGlow: "0 4px 15px rgba(51,98,144,0.40)",
} as const;

// ─── ANIMATIONS ──────────────────────────────────────────────
export const animations = {
  /** Default easing for all transitions */
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  /** Durations */
  duration: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
    reveal: "700ms",
  },
  /** Scroll-reveal defaults */
  scrollReveal: {
    type: "fade-up",
    distance: "30px",
    stagger: "100ms",
  },
  /** Hover effects */
  hover: {
    scale: 1.03,
    shadowTransition: "box-shadow 0.3s ease, transform 0.3s ease",
  },
  /** Micro-interactions */
  micro: {
    buttonPress: "scale(0.97)",
    iconBounce: "translateY(-2px)",
  },
} as const;

// ─── COMPONENT GUIDELINES ────────────────────────────────────
export const componentGuidelines = {
  buttons: {
    primary:
      "Filled with primary (#336290), white text, 12px radius, subtle glow shadow, 600 weight, 15px text, px-6 py-3",
    secondary:
      "Ghost/outline with primary border, primary text, transparent bg, on hover fills primary at 10% opacity",
    sizes: {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-[15px]",
      lg: "px-8 py-4 text-base",
    },
  },
  cards: {
    style:
      "White/cardSurface background, 16px radius, card shadow, 1px border neutralLight, 24px internal padding",
    hover: "Elevate shadow + subtle translateY(-4px)",
  },
  icons: {
    style: "Lucide React icons, 24px default, 1.5px stroke, consistent weight",
    featureIcons: "48px container with primary-10% circle bg",
  },
  inputs: {
    style:
      "8px radius, 1px border neutralLight, 16px padding, on focus: primary ring (inputFocus shadow)",
  },
  images: {
    style: "16px corner radius, object-cover, consistent 16px spacing from text",
  },
} as const;
