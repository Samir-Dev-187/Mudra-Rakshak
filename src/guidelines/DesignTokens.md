# Design Tokens & Component Library
## Loan Utilization Tracker - Mobile UI Kit

### Color Palette

#### Primary Colors
```css
--primary-blue: #1E88E5      /* Main brand color */
--primary-green: #2E7D32     /* Success, approval */
--primary-red: #D32F2F       /* Error, rejection */
--accent-yellow: #F9A825     /* Warning, attention */
```

#### Secondary Colors
```css
--blue-light: #1976D2        /* Hover states */
--blue-lighter: #26C6DA      /* Gradients, accents */
--green-dark: #1B5E20        /* Hover states */
--white: #FFFFFF             /* Backgrounds, text */
--neutral-bg: #F8F9FA        /* App background */
```

#### Semantic Colors
```css
--success: #2E7D32
--success-bg: #F1F8E9
--error: #D32F2F
--error-bg: #FFEBEE
--warning: #F9A825
--warning-bg: #FFF8E1
--info: #1E88E5
--info-bg: #E3F2FD
```

#### Text Colors
```css
--text-primary: #1a1a1a      /* Headings, important text */
--text-secondary: #6b7280    /* Body text, descriptions */
--text-muted: #9ca3af        /* Hints, disabled */
--text-on-primary: #FFFFFF   /* Text on colored backgrounds */
```

### Typography

#### Font Family
```css
font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

#### Font Weights
```css
--font-weight-normal: 400
--font-weight-medium: 500
--font-weight-semibold: 600
--font-weight-bold: 700
```

#### Font Sizes
```css
--text-xs: 0.75rem    /* 12px - Captions, micro-copy */
--text-sm: 0.875rem   /* 14px - Secondary text */
--text-base: 1rem     /* 16px - Body text */
--text-lg: 1.125rem   /* 18px - Subheadings */
--text-xl: 1.25rem    /* 20px - Card titles */
--text-2xl: 1.5rem    /* 24px - Page titles */
--text-3xl: 1.875rem  /* 30px - Hero text */
--text-4xl: 2.25rem   /* 36px - Splash screen */
```

#### Line Heights
```css
--leading-tight: 1.25
--leading-normal: 1.5
--leading-relaxed: 1.75
```

### Spacing Scale

```css
--spacing-1: 0.25rem   /* 4px */
--spacing-2: 0.5rem    /* 8px */
--spacing-3: 0.75rem   /* 12px */
--spacing-4: 1rem      /* 16px - Base spacing */
--spacing-5: 1.25rem   /* 20px - Card padding */
--spacing-6: 1.5rem    /* 24px */
--spacing-8: 2rem      /* 32px */
--spacing-10: 2.5rem   /* 40px */
--spacing-12: 3rem     /* 48px */
```

### Border Radius

```css
--radius-sm: 0.5rem    /* 8px - Small elements */
--radius-md: 0.75rem   /* 12px - Buttons, inputs */
--radius-lg: 1rem      /* 16px - Cards */
--radius-xl: 1.5rem    /* 24px - Large cards */
--radius-2xl: 2rem     /* 32px - Modal dialogs */
--radius-full: 9999px  /* Circular elements */
```

### Shadows

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)
--shadow-md: 0 2px 8px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.06)
--shadow-lg: 0 4px 16px rgba(0, 0, 0, 0.06), 0 8px 24px rgba(0, 0, 0, 0.08)
--shadow-xl: 0 8px 32px rgba(0, 0, 0, 0.10)
--shadow-premium: 0 2px 8px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.06)
--shadow-premium-lg: 0 4px 16px rgba(0, 0, 0, 0.06), 0 8px 24px rgba(0, 0, 0, 0.08)
```

### Animation Durations & Easing

```css
--duration-fast: 150ms
--duration-normal: 200ms
--duration-medium: 300ms
--duration-slow: 600ms
--duration-splash: 900ms

--ease-in: cubic-bezier(0.4, 0, 1, 1)
--ease-out: cubic-bezier(0, 0, 0.2, 1)
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1)
```

### Component Heights

```css
--height-input: 3.5rem      /* 56px - Input fields */
--height-button: 3.5rem     /* 56px - Primary buttons */
--height-button-sm: 2.5rem  /* 40px - Secondary buttons */
--height-navbar: 4.5rem     /* 72px - Bottom navigation */
--height-header: 4rem       /* 64px - Sticky headers */
```

---

## Component Variants

### Button States

#### Primary Button (Gradient)
- **Default**: `bg-gradient-to-r from-[#1E88E5] to-[#2E7D32]`
- **Hover**: `from-[#1976D2] to-[#1B5E20]`
- **Active**: `scale-95`
- **Disabled**: `opacity-50 cursor-not-allowed`
- **Loading**: Show spinner + `cursor-wait`

#### Secondary Button (Outline)
- **Default**: `border-2 border-[#1E88E5] text-[#1E88E5] bg-white`
- **Hover**: `bg-blue-50 border-[#1976D2]`
- **Active**: `scale-98`
- **Disabled**: `opacity-50 border-gray-300 text-gray-400`

#### Destructive Button
- **Default**: `bg-[#D32F2F] text-white`
- **Hover**: `bg-[#C62828]`
- **Active**: `scale-95`

### Input States

#### Text Input
- **Default**: `border-2 border-gray-200 bg-gray-50`
- **Focus**: `border-[#1E88E5] bg-blue-50 ring-2 ring-[#1E88E5]/20`
- **Error**: `border-[#D32F2F] bg-red-50`
- **Disabled**: `bg-gray-100 text-gray-400 cursor-not-allowed`
- **Success**: `border-[#2E7D32] bg-green-50`

#### OTP Input Box
- **Default**: `border-2 border-gray-300 bg-white`
- **Filled**: `border-[#2E7D32] bg-green-50`
- **Error**: `border-[#D32F2F] bg-red-50 + shake animation`
- **Focus**: `border-[#1E88E5] bg-blue-50 ring-2 ring-[#1E88E5]/20`

### Badge States

#### Status Badges
- **Pending**: `bg-yellow-50 text-yellow-700 border-yellow-200`
- **Approved**: `bg-green-50 text-green-700 border-green-200`
- **Rejected**: `bg-red-50 text-red-700 border-red-200`

### Bottom Navigation

#### Nav Item States
- **Active**: `text-[#1E88E5] scale-110`
- **Inactive**: `text-gray-400`
- **Hover**: `text-gray-600 scale-105`

### Modal/Dialog

#### Overlay
- **Background**: `bg-black/50 backdrop-blur-sm`
- **Entry**: `animate-fade-in`

#### Dialog Content
- **Border Radius**: `rounded-3xl`
- **Shadow**: `shadow-premium-lg`
- **Entry**: `animate-slide-up`

### Toast Notifications

#### Success Toast
- **Background**: `bg-green-50 border-green-200`
- **Icon Color**: `text-[#2E7D32]`

#### Error Toast
- **Background**: `bg-red-50 border-red-200`
- **Icon Color**: `text-[#D32F2F]`

#### Info Toast
- **Background**: `bg-blue-50 border-blue-200`
- **Icon Color**: `text-[#1E88E5]`

---

## Micro-interactions

### Button Press
```css
active:scale-95
transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1)
```

### Card Hover
```css
hover:shadow-premium-lg
transition: shadow 0.3s ease-out
```

### Input Focus
```css
focus:border-[#1E88E5]
focus:ring-2 focus:ring-[#1E88E5]/20
transition: all 0.2s ease-out
```

### Icon Float
```css
@keyframes float {
  0%, 100% { transform: translateY(0px) }
  50% { transform: translateY(-20px) }
}
animation: float 3s ease-in-out infinite
```

### Shake Error
```css
@keyframes shake {
  0%, 100% { transform: translateX(0) }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-4px) }
  20%, 40%, 60%, 80% { transform: translateX(4px) }
}
animation: shake 0.5s ease-in-out
```

### Checkmark Pop
```css
@keyframes checkPop {
  0% { transform: scale(0) }
  50% { transform: scale(1.1) }
  100% { transform: scale(1) }
}
animation: checkPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both
```

---

## Accessibility Guidelines

### Contrast Ratios
- **Normal Text**: Minimum 4.5:1
- **Large Text (18px+)**: Minimum 3:1
- **UI Components**: Minimum 3:1

### Touch Targets
- **Minimum Size**: 44x44px (following iOS/Android guidelines)
- **Spacing**: At least 8px between interactive elements

### Focus Indicators
- **Visible Focus Ring**: 2px solid outline
- **Color**: Primary blue (#1E88E5)
- **Offset**: 2px from element

### Screen Reader Labels
- All interactive elements must have accessible labels
- Use aria-label for icon-only buttons
- Provide alt text for images

---

## Layout Grid

### Mobile (320px - 768px)
- **Container Max Width**: 448px (28rem)
- **Padding**: 20px (1.25rem) horizontal
- **Safe Areas**: Top/Bottom 16px from screen edges

### Columns
- **Single Column Layout**: Full width cards
- **Two Column**: For button groups, stats

### Spacing
- **Section Margin**: 24px (1.5rem)
- **Card Margin**: 20px (1.25rem)
- **Element Padding**: 16-20px (1-1.25rem)

---

## Export Specifications

### Icon Sizes
- **Small**: 16x16px
- **Medium**: 20x20px
- **Large**: 24x24px
- **Extra Large**: 32x32px

### Image Formats
- **Icons**: SVG (preferred)
- **Photos**: WebP with JPEG fallback
- **Illustrations**: SVG or PNG @2x

### Asset Naming Convention
```
component-name_variant_state@size.extension

Examples:
- button_primary_default.svg
- icon_camera_medium.svg
- badge_approved.png
- input_text_focus@2x.png
```

---

## Responsive Breakpoints

```css
--breakpoint-sm: 640px
--breakpoint-md: 768px
--breakpoint-lg: 1024px
--breakpoint-xl: 1280px
```

### Mobile-First Approach
- Default: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

---

## Motion Design Principles

### Entry Animations
- **Slide Up**: Cards, modals entering from bottom
- **Fade In**: General content appearance
- **Scale In**: Success states, confirmations

### Exit Animations
- **Slide Down**: Dismissing modals
- **Fade Out**: Hiding elements
- **Scale Out**: Removing items

### Transitions
- **Page Changes**: 300ms fade + slide
- **Tab Switches**: 200ms cross-fade
- **State Changes**: 150ms ease-out

---

## Government & Trust Design Patterns

### Security Indicators
- Shield icons for secure features
- Green checkmarks for verified states
- Lock icons for protected data

### Official Branding
- Government logo placement (top-left)
- Official seal or badge at bottom
- "Government Approved" badges

### Information Hierarchy
- Critical information: Larger, bolder
- Supporting info: Smaller, muted
- Legal text: Smallest, gray

---

## Localization Support

### Languages Supported
- English (en)
- Hindi (hi)

### Text Expansion
- Allow 30-40% text expansion for Hindi
- Use flexible containers
- Test with longest possible strings

### RTL Support (Future)
- Currently LTR only
- Future support for RTL languages planned
