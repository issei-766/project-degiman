# DigiMan Design System

> Single Source of Truth: TOP-1.png ~ TOP-9.png
> Brand Reference: 参考-1.png ~ 参考-15.png

---

## 1. Color Tokens

### Primary
| Token | Value | Usage |
|-------|-------|-------|
| `primary-500` | `#3B82F6` | Buttons, Links, Icons, Accents |
| `primary-600` | `#2563EB` | Hover states |
| `primary-100` | `#DBEAFE` | Light backgrounds, Badges |
| `primary-50` | `#EFF6FF` | Section backgrounds |

### Secondary
| Token | Value | Usage |
|-------|-------|-------|
| `secondary-500` | `#60A5FA` | Gradient elements, Decorative circles |
| `secondary-300` | `#93C5FD` | Subtle accents |

### Neutral
| Token | Value | Usage |
|-------|-------|-------|
| `neutral-900` | `#111827` | Headings, Primary text |
| `neutral-700` | `#374151` | Subheadings |
| `neutral-600` | `#4B5563` | Body text |
| `neutral-400` | `#9CA3AF` | Caption, Placeholder |
| `neutral-200` | `#E5E7EB` | Borders, Dividers |
| `neutral-100` | `#F3F4F6` | Section backgrounds (gray) |
| `neutral-50` | `#F9FAFB` | Card backgrounds |
| `white` | `#FFFFFF` | Primary backgrounds, Cards |

### Semantic
| Token | Value | Usage |
|-------|-------|-------|
| `success` | `#10B981` | Success states |
| `warning` | `#F59E0B` | Warning states |
| `error` | `#EF4444` | Error states |
| `info` | `#3B82F6` | Info (= primary) |

---

## 2. Typography

### Font Family
```css
--font-primary: "Noto Sans JP", "Hiragino Sans", "Hiragino Kaku Gothic ProN", sans-serif;
--font-english: "Inter", "Helvetica Neue", sans-serif;
```

### Type Scale
| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `display-lg` | 48px / 3rem | 700 | 1.2 | Hero headline |
| `display-md` | 36px / 2.25rem | 700 | 1.25 | Section titles |
| `heading-lg` | 28px / 1.75rem | 700 | 1.3 | Card titles, H2 |
| `heading-md` | 24px / 1.5rem | 600 | 1.35 | H3 |
| `heading-sm` | 20px / 1.25rem | 600 | 1.4 | H4 |
| `body-lg` | 18px / 1.125rem | 400 | 1.7 | Lead paragraphs |
| `body-md` | 16px / 1rem | 400 | 1.75 | Body text |
| `body-sm` | 14px / 0.875rem | 400 | 1.6 | Secondary text |
| `caption` | 12px / 0.75rem | 400 | 1.5 | Labels, Captions |

### Section Header Pattern
```
[Japanese Title] - display-md, neutral-900, bold
[English Subtitle] - body-sm, neutral-400, tracking-wide
```
Example:
- "デジマンとは？" / "Who we are"
- "支援実績" / "Achievements"
- "メンバー" / "Member"

---

## 3. Spacing

### Base Unit
```css
--spacing-unit: 4px;
```

### Scale
| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Minimal gaps |
| `space-2` | 8px | Tight spacing |
| `space-3` | 12px | Small gaps |
| `space-4` | 16px | Default padding |
| `space-5` | 20px | Medium spacing |
| `space-6` | 24px | Section padding |
| `space-8` | 32px | Large gaps |
| `space-10` | 40px | Section margins |
| `space-12` | 48px | Large section margins |
| `space-16` | 64px | Hero spacing |
| `space-20` | 80px | Section separators |
| `space-24` | 96px | Major section gaps |

---

## 4. Grid & Layout

### Container
```css
--container-max: 1200px;
--container-padding: 24px; /* mobile: 16px */
```

### Breakpoints
| Token | Value | Description |
|-------|-------|-------------|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |
| `2xl` | 1536px | Wide screens |

### Grid
- 12-column grid for desktop
- Gap: 24px (desktop), 16px (mobile)
- Cards: 3-column (desktop), 2-column (tablet), 1-column (mobile)

---

## 5. Component Patterns

### Button

#### Primary Button
```css
.btn-primary {
  background: var(--primary-500);
  color: white;
  padding: 12px 32px;
  border-radius: 9999px; /* full rounded */
  font-weight: 500;
  font-size: 14px;
  transition: background 0.2s;
}
.btn-primary:hover {
  background: var(--primary-600);
}
```

#### Secondary Button (Outline)
```css
.btn-secondary {
  background: white;
  color: var(--primary-500);
  border: 1px solid var(--primary-500);
  padding: 12px 32px;
  border-radius: 9999px;
  font-weight: 500;
  font-size: 14px;
}
.btn-secondary:hover {
  background: var(--primary-50);
}
```

### Card

#### Case Study Card (TOP-4)
```
┌─────────────────────────┐
│  [Image with overlay]   │
│  Logo badges            │
├─────────────────────────┤
│  Category label         │
│  Company name (bold)    │
│  Description            │
│  Stats row              │
└─────────────────────────┘

- Background: white
- Border-radius: 12px
- Shadow: 0 4px 6px -1px rgba(0,0,0,0.1)
- Image aspect ratio: 16:9
```

#### Member Card (TOP-5)
```
┌─────────────────────────┐
│      ○ Avatar ○         │
│    (circular, 80px)     │
│                         │
│  ┌─────────────────┐    │
│  │ Company Badge   │    │
│  └─────────────────┘    │
│                         │
│  経歴や実績              │
└─────────────────────────┘

- Avatar: circular, border: 3px solid primary-500
- Badge: primary-500 bg, white text, rounded
- Background: primary-50 gradient
```

#### Link Card (TOP-9)
```
┌─────────────────────────┐
│  Background image       │
│  with dark overlay      │
│                         │
│  English label (small)  │
│  Japanese title (large) │
│                         │
│              [→]        │
└─────────────────────────┘

- Border-radius: 16px
- Overlay: linear-gradient with opacity
- Arrow: circular blue button
```

### Section

#### Standard Section
```css
.section {
  padding: 80px 0;
}
.section-header {
  text-align: center;
  margin-bottom: 48px;
}
.section-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--neutral-900);
}
.section-subtitle {
  font-size: 14px;
  color: var(--neutral-400);
  letter-spacing: 0.1em;
  margin-top: 8px;
}
```

#### Alternating Backgrounds
- Section 1: white
- Section 2: neutral-100
- Section 3: white
- Section 4: primary-50 (for emphasis)

### Navigation

#### Header
```
┌────────────────────────────────────────────┐
│ [Logo]     Nav1  Nav2  Nav3  Nav4   [CTA] │
└────────────────────────────────────────────┘

- Height: 72px
- Background: white
- Border-bottom: 1px solid neutral-200
- Logo: left aligned
- Nav: center or right
- CTA: primary button, right
```

### Stats Display (TOP-8)
```
┌─────────┐  ┌─────────┐  ┌─────────┐
│  Icon   │  │  Icon   │  │  Icon   │
│   3%    │  │   1%    │  │  20%    │
│    ↓    │  │    ↓    │  │    ↓    │
│   6%    │  │  2.5%   │  │  30%    │
│  Label  │  │  Label  │  │  Label  │
└─────────┘  └─────────┘  └─────────┘

- Number: display-lg, neutral-900
- Unit: heading-sm, neutral-600
- Comparison arrow: primary-500
```

### Feature Circle (TOP-6)
```
Large circular diagram with:
- Main circle: primary gradient border
- 3 inner circles for features
- Connecting lines
- Icons and labels inside circles
```

---

## 6. Iconography

### Style
- Line icons (outlined)
- Stroke: 1.5-2px
- Color: primary-500 or neutral-600
- Size: 24px (default), 20px (small), 32px (large)

### Recommended Icon Set
- Heroicons (matches style)
- Lucide Icons (alternative)

---

## 7. Effects

### Shadows
| Token | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle elevation |
| `shadow-md` | `0 4px 6px -1px rgba(0,0,0,0.1)` | Cards |
| `shadow-lg` | `0 10px 15px -3px rgba(0,0,0,0.1)` | Modals, Dropdowns |

### Border Radius
| Token | Value | Usage |
|-------|-------|-------|
| `rounded-sm` | 4px | Inputs |
| `rounded-md` | 8px | Small cards |
| `rounded-lg` | 12px | Cards |
| `rounded-xl` | 16px | Large cards |
| `rounded-full` | 9999px | Buttons, Avatars |

### Transitions
```css
--transition-fast: 150ms ease;
--transition-base: 200ms ease;
--transition-slow: 300ms ease;
```

---

## 8. Accessibility

### Color Contrast
- Body text on white: minimum 4.5:1
- Headings on white: minimum 7:1
- Interactive elements: minimum 3:1

### Focus States
```css
:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}
```

### Heading Hierarchy
- One `<h1>` per page (hero title)
- Sequential heading levels (h1 → h2 → h3)
- Section titles: `<h2>`
- Card titles: `<h3>`

### ARIA Guidelines
- All interactive elements must be keyboard accessible
- Images must have alt text
- Form inputs must have labels
- Use semantic HTML elements

---

## 9. Brand Elements

### Logo
- Primary: Blue text "DigiMan" with icon
- Position: Top-left in header

### Signature Patterns
1. **Isometric Illustrations** - Hero section uses isometric office/tech illustrations
2. **Circular Diagrams** - Feature sections use interconnected circles
3. **Client Logo Grid** - Grayscale logos on light background
4. **Stats with Arrows** - Before/after comparison with upward arrows

### Photography Style
- Professional office environments
- Team/business people (diverse, professional attire)
- Clean, well-lit, modern aesthetic

---

## 10. Implementation Notes

### Tech Stack (Recommended)
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Components**: Custom (no UI library dependency)
- **Icons**: Heroicons or Lucide
- **Fonts**: Google Fonts (Noto Sans JP, Inter)

### File Structure
```
src/
├── app/
│   ├── page.tsx          # Top page
│   ├── layout.tsx        # Root layout
│   └── [other pages]/
├── components/
│   ├── ui/               # Base components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ...
│   ├── sections/         # Page sections
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   └── ...
│   └── layout/           # Layout components
│       ├── Header.tsx
│       └── Footer.tsx
├── styles/
│   └── globals.css       # Tailwind + custom CSS
└── lib/
    └── constants.ts      # Design tokens as JS
```

### Tailwind Config Extension
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          500: '#3B82F6',
          600: '#2563EB',
        },
      },
      fontFamily: {
        sans: ['Noto Sans JP', 'Inter', 'sans-serif'],
      },
    },
  },
}
```
