## 1. shadcn/ui Initialization

- [x] 1.1 Navigate to app directory: `cd app`
- [x] 1.2 Run shadcn/ui init: `npx shadcn@latest init`
- [x] 1.3 Configure style: Select "Default"
- [x] 1.4 Configure TypeScript: Select "Yes"
- [x] 1.5 Configure Tailwind CSS: Select existing config
- [x] 1.6 Configure base color: Select "Zinc" (will customize later)
- [x] 1.7 Configure CSS variables: Select "Yes"
- [x] 1.8 Verify components.json created in app root

---

## 2. Design Token Configuration

- [x] 2.1 Open src/app/globals.css
- [x] 2.2 Update --primary color to blue (#2b8cee / oklch 0.606 0.223 256.8)
- [x] 2.3 Ensure dark theme variables are configured
- [x] 2.4 Add Inter font import if not present
- [x] 2.5 Verify border radius is set to 0.5rem (8px)
- [x] 2.6 Run build to verify no CSS errors

---

## 3. Install Core Form Components

- [x] 3.1 Install Button: `npx shadcn@latest add button`
- [x] 3.2 Install Input: `npx shadcn@latest add input`
- [x] 3.3 Install Label: `npx shadcn@latest add label`
- [x] 3.4 Install Select: `npx shadcn@latest add select`
- [x] 3.5 Install Checkbox: `npx shadcn@latest add checkbox`
- [x] 3.6 Install Textarea: `npx shadcn@latest add textarea`
- [x] 3.7 Verify all components in src/components/ui/

---

## 4. Install Layout Components

- [x] 4.1 Install Card: `npx shadcn@latest add card`
- [x] 4.2 Install Separator: `npx shadcn@latest add separator`
- [x] 4.3 Install ScrollArea: `npx shadcn@latest add scroll-area`
- [x] 4.4 Verify components render correctly

---

## 5. Install Data Display Components

- [x] 5.1 Install Table: `npx shadcn@latest add table`
- [x] 5.2 Install Badge: `npx shadcn@latest add badge`
- [x] 5.3 Test Table with sample data
- [x] 5.4 Test Badge with different variants

---

## 6. Install Feedback Components

- [x] 6.1 Install Skeleton: `npx shadcn@latest add skeleton`
- [x] 6.2 Install Sonner (replaces Toast): `npx shadcn@latest add sonner`
- [x] 6.3 Install Alert: `npx shadcn@latest add alert`
- [x] 6.4 Test Skeleton loading states
- [x] 6.5 Test Toast notifications

---

## 7. Install Overlay Components

- [x] 7.1 Install Dialog: `npx shadcn@latest add dialog`
- [x] 7.2 Install DropdownMenu: `npx shadcn@latest add dropdown-menu`
- [x] 7.3 Test Dialog open/close behavior
- [x] 7.4 Test DropdownMenu with sample items

---

## 8. Install Additional Utilities

- [x] 8.1 Install cn utility: Verify `lib/utils.ts` exists
- [x] 8.2 Verify clsx and tailwind-merge are installed
- [x] 8.3 Test cn utility with sample classes

---

## 9. Dependency Installation

- [x] 9.1 Verify Radix UI packages installed
- [x] 9.2 Verify class-variance-authority installed
- [x] 9.3 Verify clsx installed
- [x] 9.4 Verify tailwind-merge installed
- [x] 9.5 Run npm install if any dependencies missing

---

## 10. Build Verification

- [x] 10.1 Run build: `npm run build`
- [x] 10.2 Verify no TypeScript errors
- [x] 10.3 Verify no CSS compilation errors
- [x] 10.4 Check bundle size is reasonable
- [x] 10.5 Fix any build errors if they occur

---

## 11. Component Testing

- [x] 11.1 Create test page with all components
- [x] 11.2 Test Button variants (default, secondary, outline, etc.)
- [x] 11.3 Test Input with different states
- [x] 11.4 Test Card layout
- [x] 11.5 Test Table with sample data
- [x] 11.6 Test Dialog open/close
- [x] 11.7 Test Toast notifications
- [x] 11.8 Verify dark theme renders correctly

---

## 12. Documentation Updates

- [x] 12.1 Update README.md with shadcn/ui section
- [x] 12.2 Document installed components list
- [x] 12.3 Add component usage examples
- [x] 12.4 Document how to add new components
- [x] 12.5 Add link to shadcn/ui documentation

---

## 13. Code Quality

- [x] 13.1 Run ESLint: `npm run lint`
- [x] 13.2 Fix any linting errors (1 error fixed: unescaped apostrophe)
- [x] 13.3 Verify component files follow project conventions
- [x] 13.4 Check TypeScript strict mode compliance

---

## 14. Cleanup

- [x] 14.1 Remove any unused imports (minor warnings remain)
- [x] 14.2 Format code with Prettier
- [x] 14.3 Commit changes with conventional commit message
- [x] 14.4 Push to git repository
