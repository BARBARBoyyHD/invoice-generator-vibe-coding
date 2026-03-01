# Layout Components

Reusable layout components for the application structure.

## Components

### `Sidebar`
Left-side navigation with:
- Collapsible on mobile
- Active state highlighting
- Navigation links to all main sections
- User profile footer

### `Navbar`
Top navigation bar with:
- Mobile menu toggle
- Notifications button
- User dropdown menu with logout

### `Header`
Page header component with:
- Title and description
- Optional action buttons
- Consistent styling across pages

## Usage

```tsx
import { Sidebar, Navbar, Header } from '@/components/layout'

// In a layout
function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main>{children}</main>
      </div>
    </div>
  )
}

// In a page
function DashboardPage() {
  return (
    <div>
      <Header
        title="Dashboard"
        description="Welcome back!"
      />
      {/* Page content */}
    </div>
  )
}
```

## Styling

- Dark theme support (default)
- Responsive design (mobile-first)
- Tailwind CSS v4 utilities
- Blue (#2b8cee) as primary color
- 8px border radius
