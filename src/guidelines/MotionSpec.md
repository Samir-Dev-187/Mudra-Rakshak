# Motion & Animation Specification
## Loan Utilization Tracker - Mobile App

---

## Animation Philosophy

### Principles
1. **Purposeful**: Every animation serves a functional purpose
2. **Performant**: Smooth 60fps animations on mobile devices
3. **Delightful**: Add personality without being distracting
4. **Accessible**: Respect user motion preferences

---

## Duration Standards

### Micro Interactions (100-200ms)
- Button press feedback
- Toggle switches
- Checkbox/radio selection
- Input focus states

```css
duration: 150ms
easing: ease-out
```

### Standard Transitions (200-350ms)
- Card hover states
- Dropdown menus
- Tooltip appearance
- Tab switching

```css
duration: 300ms
easing: cubic-bezier(0.4, 0, 0.2, 1)
```

### Modal & Overlays (300-600ms)
- Dialog entry/exit
- Drawer slides
- Full-screen transitions
- Sheet animations

```css
duration: 400ms
easing: cubic-bezier(0.4, 0, 0.2, 1)
```

### Splash & Hero (600-900ms)
- Splash screen animations
- Hero element entrances
- Success confirmations
- Large state changes

```css
duration: 700ms
easing: cubic-bezier(0.34, 1.56, 0.64, 1) /* Bounce */
```

---

## Easing Functions

### Ease-Out (Entrances)
**Use for**: Elements entering the screen, expanding

```css
cubic-bezier(0, 0, 0.2, 1)
```

### Ease-In (Exits)
**Use for**: Elements leaving the screen, collapsing

```css
cubic-bezier(0.4, 0, 1, 1)
```

### Ease-In-Out (Position Changes)
**Use for**: Elements moving position, size changes

```css
cubic-bezier(0.4, 0, 0.2, 1)
```

### Bounce (Success States)
**Use for**: Confirmations, success messages

```css
cubic-bezier(0.34, 1.56, 0.64, 1)
```

---

## Splash Screen Animation

### Sequence (Total: 3000ms)

#### Stage 1: Logo Display (0-800ms)
```
- Shield icon fades in
- Scale: 0 → 1
- Opacity: 0 → 1
- Duration: 400ms
- Easing: ease-out
```

#### Stage 2: Morphing (800-1800ms)
```
- Shield → Pulse circle → Checkmark
- Rotation: 0deg → 45deg (shield out)
- Rotation: -45deg → 0deg (checkmark in)
- Scale: 1 → 0 → 1.1 → 1
- Duration: 1000ms
- Easing: cubic-bezier(0.34, 1.56, 0.64, 1)
```

#### Stage 3: Complete (1800-3000ms)
```
- Checkmark pops
- App name slides up
- Pulse rings emanate
- Micro bounce
- Duration: 1200ms
- Easing: bounce
```

### Code Example
```tsx
// Stage transitions
const [stage, setStage] = useState("logo");

useEffect(() => {
  setTimeout(() => setStage("morph"), 800);
  setTimeout(() => setStage("complete"), 1800);
  setTimeout(() => onComplete(), 3000);
}, []);
```

---

## Login → Dashboard Transition

### Sequence (Total: 600ms)

#### Login Fade Out (0-200ms)
```
- Opacity: 1 → 0
- Transform: translateY(0) → translateY(-20px)
- Easing: ease-in
```

#### Overlap (200-300ms)
```
- Both screens visible
- Blur effect on login screen
```

#### Dashboard Slide In (300-600ms)
```
- Opacity: 0 → 1
- Transform: translateY(20px) → translateY(0)
- Easing: ease-out
```

---

## OTP Input Animations

### Auto-Focus Flow
```css
/* When digit is entered */
transition: border-color 150ms ease-out

/* Jump to next input */
.input-box {
  transform: scale(1);
  transition: transform 100ms ease-out;
}

.input-box:focus {
  transform: scale(1.05);
}
```

### Success State
```css
@keyframes fillSuccess {
  0% {
    background: white;
    border-color: #e5e7eb;
  }
  100% {
    background: #f0fdf4;
    border-color: #2E7D32;
  }
}

animation: fillSuccess 200ms ease-out forwards;
```

### Error State (Shake)
```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
  20%, 40%, 60%, 80% { transform: translateX(4px); }
}

animation: shake 500ms ease-in-out;
```

---

## Success Confirmation Animation

### Checkmark Pop (600ms)
```css
@keyframes checkPop {
  0% {
    transform: scale(0) rotate(-45deg);
    opacity: 0;
  }
  50% {
    transform: scale(1.2) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}

animation: checkPop 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 200ms both;
```

### Pulse Rings
```css
@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
```

### Floating Icons
```css
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

animation: float 3s ease-in-out infinite;
```

---

## Bottom Navigation

### Tab Switch
```css
/* Inactive → Active */
.nav-item {
  transition: all 200ms ease-out;
}

.nav-item.active {
  color: #1E88E5;
  transform: scale(1.1);
}

/* Icon bounce on tap */
.nav-item:active {
  animation: tabBounce 300ms ease-out;
}

@keyframes tabBounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(0.9); }
}
```

---

## Card Animations

### Entry Animation (Staggered)
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card:nth-child(1) {
  animation: slideUp 300ms ease-out 0ms both;
}

.card:nth-child(2) {
  animation: slideUp 300ms ease-out 100ms both;
}

.card:nth-child(3) {
  animation: slideUp 300ms ease-out 200ms both;
}
```

### Hover State
```css
.card {
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
```

---

## Button Interactions

### Press Feedback
```css
.button {
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
}

.button:active {
  transform: scale(0.95);
}
```

### Loading State
```css
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.spinner {
  animation: spin 1s linear infinite;
}
```

### Ripple Effect (Optional Enhancement)
```css
@keyframes ripple {
  to {
    transform: scale(4);
    opacity: 0;
  }
}

.ripple {
  animation: ripple 600ms ease-out;
}
```

---

## Toast Notifications

### Entry (Slide from top)
```css
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

animation: slideDown 300ms ease-out;
```

### Exit (Fade out)
```css
@keyframes fadeOut {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-20px);
  }
}

animation: fadeOut 200ms ease-in forwards;
```

### Progress Bar
```css
@keyframes progress {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

.toast-progress {
  animation: progress 4000ms linear;
}
```

---

## Modal/Dialog Animations

### Backdrop Fade
```css
@keyframes backdropFade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

animation: backdropFade 300ms ease-out;
```

### Dialog Scale + Slide
```css
@keyframes dialogEnter {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

animation: dialogEnter 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
```

---

## Skeleton Loading

### Pulse Animation
```css
@keyframes pulse {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 0.8;
  }
}

.skeleton {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

### Shimmer Effect
```css
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.shimmer {
  background: linear-gradient(
    90deg,
    #f0f0f0 0%,
    #f8f8f8 50%,
    #f0f0f0 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}
```

---

## Page Transitions

### Tab Switch (Cross-fade)
```css
/* Outgoing tab */
@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

/* Incoming tab */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.tab-exit {
  animation: fadeOut 200ms ease-out;
}

.tab-enter {
  animation: fadeIn 300ms ease-out;
}
```

---

## Accessibility Considerations

### Respect User Preferences
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Focus Indicators (Never remove)
```css
.button:focus-visible {
  outline: 2px solid #1E88E5;
  outline-offset: 2px;
  transition: outline 150ms ease-out;
}
```

---

## Performance Optimization

### Use Transform & Opacity
```css
/* ✅ GOOD - GPU accelerated */
.element {
  transform: translateY(0);
  opacity: 1;
  transition: transform 300ms, opacity 300ms;
}

/* ❌ AVOID - CPU intensive */
.element {
  top: 0;
  height: 100px;
  transition: top 300ms, height 300ms;
}
```

### Will-Change Hint
```css
/* For frequently animated elements */
.modal {
  will-change: transform, opacity;
}

/* Remove after animation completes */
.modal.animated {
  will-change: auto;
}
```

### Hardware Acceleration
```css
.element {
  transform: translateZ(0);
  backface-visibility: hidden;
}
```

---

## Lottie Animation Specs

### Splash Screen (Recommended)
```json
{
  "framerate": 60,
  "duration": 3000,
  "size": "400x400",
  "layers": [
    {
      "name": "shield",
      "type": "shape",
      "start": 0,
      "end": 800
    },
    {
      "name": "morph",
      "type": "shape",
      "start": 800,
      "end": 1800
    },
    {
      "name": "checkmark",
      "type": "shape",
      "start": 1800,
      "end": 3000
    }
  ]
}
```

### Export Settings
- **Format**: JSON
- **Compression**: Enabled
- **Size**: Max 100KB
- **Fallback**: Static PNG provided

---

## Testing Checklist

### Animation Quality
- [ ] 60fps on low-end devices
- [ ] No jank or stuttering
- [ ] Smooth on first load
- [ ] Works with reduced motion

### Timing
- [ ] Not too fast (jarring)
- [ ] Not too slow (boring)
- [ ] Appropriate for action
- [ ] Feels natural

### Functionality
- [ ] Provides feedback
- [ ] Guides attention
- [ ] Indicates state change
- [ ] Enhances UX

---

## Implementation Examples

### React with Tailwind
```tsx
// Fade in on mount
<div className="animate-fade-in">
  Content
</div>

// Slide up with delay
<div 
  className="animate-slide-up"
  style={{ animationDelay: '200ms' }}
>
  Content
</div>

// Custom animation
<div 
  className="transition-smooth hover:scale-105"
>
  Interactive element
</div>
```

### Framer Motion (Advanced)
```tsx
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3, ease: 'easeOut' }}
>
  Content
</motion.div>
```

---

## Frame-by-Frame Specifications

### Success Checkmark (600ms / 36 frames @ 60fps)

**Frame 0-12 (0-200ms)**: Scale 0 → 0.5, Rotate -45° → -22°  
**Frame 13-24 (200-400ms)**: Scale 0.5 → 1.2, Rotate -22° → 5°  
**Frame 25-36 (400-600ms)**: Scale 1.2 → 1.0, Rotate 5° → 0°  

**Export**: 
- 12 PNG frames @ 2x resolution
- OR Lottie JSON
- OR CSS keyframe animation

---

## Motion Design Deliverables

### For Developers
1. CSS animation classes
2. Timing constants
3. Easing function values
4. Animation sequence diagrams

### For Designers
1. After Effects source files
2. Lottie JSON exports
3. Frame sequences (PNG)
4. Motion mockup videos

---

**Version**: 1.0  
**Last Updated**: October 2025  
**Maintained By**: Design System Team
