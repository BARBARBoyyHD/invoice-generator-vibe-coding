## Context

**Current State:**
- Next.js 16 project with foundation architecture complete (archived: 2026-02-25-foundation-architecture)
- No UI component library installed
- All UI elements would need to be built from scratch
- Tailwind CSS 4.x configured and working
- Dark theme design system defined (Stitch assets) but not implemented

**Constraints:**
- Must follow Stitch design patterns (dark theme, blue #2b8cee primary, 8px radius)
- Components must be customizable (not black-box library)
- Must work with Next.js 15 App Router and Server Components
- Must support TypeScript strict mode
- Bundle size should be minimized (tree-shaking support)

**Stakeholders:**
- Primary developer: Needs fast, reliable components for rapid development
- End users: Expect consistent, accessible, professional UI
- Future maintainers: Need clear, documented component usage

## Goals / Non-Goals

**Goals:**
1. Install and configure shadcn/ui CLI following 2026 version patterns
2. Add 10+ essential UI components for immediate use
3. Configure design tokens to match Stitch design system
4. Ensure all components support dark theme out of the box
5. Set up component import aliases (`@/components/ui/`)
6. Document component usage patterns for the team

**Non-Goals:**
1. Building custom components (shadcn/ui provides what we need)
2. Modifying shadcn/ui component internals (use as-is initially)
3. Creating component demos or Storybook (overkill for this project)
4. Adding all 40+ shadcn/ui components (add as needed)
5. Advanced theming or multiple themes (dark theme only for MVP)

## Decisions

### Decision 1: Use shadcn/ui CLI (2026 Version)

**Decision:** Initialize shadcn/ui using `npx shadcn@latest init` with interactive prompts.

**Rationale:**
- shadcn/ui 2026 introduced visual project builder (`npx shadcn create`)
- CLI handles all configuration automatically
- Components are copied into project (not npm dependencies)
- Full control over component code
- Better than manual installation (error-prone, time-consuming)

**Configuration:**
```json
{
  "style": "default",
  "typescript": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/app/globals.css",
    "baseColor": "zinc"
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

**Alternatives Considered:**
- Manual installation: Rejected - too many steps, error-prone
- Radix UI directly: Rejected - shadcn/ui provides better DX
- Material-UI/Ant Design: Rejected - too opinionated, hard to customize

---

### Decision 2: Component Selection Strategy

**Decision:** Install only essential components initially, add more as needed.

**Initial Components (Phase 1):**
- **Forms:** Button, Input, Label, Select, Checkbox, Textarea
- **Layout:** Card, Separator, ScrollArea
- **Data Display:** Table, Badge
- **Feedback:** Skeleton, Toast, Alert
- **Overlay:** Dialog, DropdownMenu

**Rationale:**
- Minimizes initial bundle size
- Reduces cognitive load (fewer files to understand)
- Add components just-in-time when building features
- Follows YAGNI principle

**Alternatives Considered:**
- Install all components: Rejected - bloat, overwhelming
- Install per-feature: Too slow, blocks development

---

### Decision 3: Design Token Configuration

**Decision:** Customize shadcn/ui theme to match Stitch design system.

**Theme Configuration:**
```css
/* In globals.css */
:root {
  --background: 222 47% 11%        /* Dark background */
  --foreground: 210 40% 98%        /* White text */
  --primary: 217 91% 60%           /* Blue #2b8cee */
  --primary-foreground: 210 40% 98%
  --radius: 0.5rem                 /* 8px border radius */
}

.font-sans {
  font-family: 'Inter', sans-serif;
}
```

**Rationale:**
- Stitch design specifies dark theme with blue primary
- shadcn/ui uses CSS variables for theming
- Easy to adjust colors without modifying components
- Consistent with project design requirements

**Alternatives Considered:**
- Use default shadcn theme: Rejected - doesn't match Stitch
- Custom theme from scratch: Overkill, shadcn theming is sufficient

---

### Decision 4: Component Import Strategy

**Decision:** Use `@/components/ui/` alias for all shadcn/ui components.

**Usage Pattern:**
```typescript
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
```

**Rationale:**
- Clean, predictable imports
- Consistent with project path aliases (`@/*` → `./src/*`)
- Separates shadcn/ui from custom components
- Easy to refactor later if needed

**Alternatives Considered:**
- `@/ui/` alias: Rejected - less explicit
- Relative imports: Rejected - fragile, hard to refactor
- Barrel exports: Rejected - hides dependencies

---

### Decision 5: Dark Theme Default

**Decision:** Configure shadcn/ui for dark theme as default, light theme optional.

**Implementation:**
```css
/* globals.css */
@layer base {
  :root {
    /* Light theme variables (fallback) */
  }
  
  .dark {
    /* Dark theme variables (default) */
  }
}

/* Force dark theme by default */
html {
  @apply dark;
}
```

**Rationale:**
- Stitch design specifies dark theme
- Primary users (freelancers) prefer dark mode
- Matches modern SaaS aesthetic
- Light theme can be added later if requested

**Alternatives Considered:**
- System preference detection: Rejected - adds complexity
- Light theme default: Rejected - doesn't match Stitch

---

## Risks / Trade-offs

### Risk 1: Component Customization Complexity

**Risk:** shadcn/ui components may not perfectly match Stitch designs, requiring customization.

**Mitigation:**
- Start with default styling, refine iteratively
- Components are copied into project (easy to modify)
- Use Tailwind utilities for minor adjustments
- Document any deviations from Stitch for future polish

---

### Risk 2: Bundle Size Growth

**Risk:** Installing many components could increase bundle size.

**Mitigation:**
- Install components just-in-time (not all at once)
- shadcn/ui components are tree-shakeable
- Monitor bundle size with `npm run build`
- Remove unused components if needed

---

### Risk 3: Version Drift

**Risk:** shadcn/ui updates may not be applied, causing component drift.

**Mitigation:**
- Document shadcn/ui version used
- Periodically check for updates
- Components are stable, updates rarely needed
- Pin shadcn CLI version in package.json

---

### Risk 4: Over-Reliance on shadcn/ui

**Risk:** Team may become dependent on shadcn/ui patterns, limiting flexibility.

**Mitigation:**
- Document that components can be modified
- Encourage understanding component internals
- Build custom components when shadcn/ui doesn't fit
- Keep component usage consistent with project patterns

---

## Migration Plan

### Step 1: Initialize shadcn/ui

```bash
cd app
npx shadcn@latest init
```

**Prompts:**
- Style: `Default`
- TypeScript: `Yes`
- Tailwind config: `tailwind.config.js`
- Base color: `Zinc` (will customize to blue)
- CSS variables: `Yes`

### Step 2: Update Design Tokens

Edit `src/app/globals.css`:
- Update `--primary` to blue (#2b8cee)
- Ensure dark theme variables are correct
- Add Inter font import

### Step 3: Install Initial Components

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add card
npx shadcn@latest add table
npx shadcn@latest add dialog
npx shadcn@latest add select
npx shadcn@latest add badge
npx shadcn@latest add skeleton
npx shadcn@latest add toast
```

### Step 4: Verify Installation

```bash
npm run build
```

Check:
- No TypeScript errors
- Components import correctly
- Dark theme renders properly

### Step 5: Update Documentation

Add to `README.md`:
- shadcn/ui usage examples
- Component list
- Customization guide

---

## Rollback Strategy

If issues arise:

1. **Remove shadcn/ui:**
   ```bash
   rm -rf src/components/ui
   rm components.json
   ```

2. **Revert globals.css changes:**
   ```bash
   git checkout src/app/globals.css
   ```

3. **Remove dependencies:**
   ```bash
   npm uninstall @radix-ui/react-* class-variance-authority clsx tailwind-merge
   ```

4. **Restore from git:**
   ```bash
   git checkout .
   ```

---

## Open Questions

1. **Should we add more components initially?**
   - Current list: 10 components
   - Could add: Checkbox, Textarea, DropdownMenu, Alert
   - Decision: Add as needed during feature development

2. **Should we enable light theme toggle?**
   - Current plan: Dark theme only
   - Could add: Theme toggle in settings
   - Decision: Defer to future change (post-MVP)

3. **Should we customize component variants?**
   - Current plan: Use default variants
   - Could add: Custom button sizes, card styles
   - Decision: Customize when specific needs arise

4. **Should we add component documentation?**
   - Current plan: Basic README section
   - Could add: Storybook, MDX docs
   - Decision: Overkill for MVP, defer to future
