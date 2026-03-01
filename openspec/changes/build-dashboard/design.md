## Context

**Current State:**
- Authentication complete (implement-auth-flow archived)
- shadcn/ui components available (add-shadcn-ui archived)
- Dashboard page exists but shows placeholder content
- Supabase database views created for dashboard analytics
- No chart library installed yet
- No dashboard state management

**Constraints:**
- Must use Recharts for charts (project tech stack)
- Must follow Stitch design patterns (dark theme, blue primary)
- Must respect RLS policies (users see only their own data)
- Must work with Server Components (Next.js 15 App Router)
- Performance: Dashboard should load within 2 seconds

**Stakeholders:**
- End users: Freelancers needing quick business insights
- Developers: Need reusable chart components for other features
- Business: Dashboard is the first screen users see (critical for retention)

## Goals / Non-Goals

**Goals:**
1. Implement revenue overview cards with 4 metrics (total, paid, pending, overdue)
2. Create monthly revenue line chart with 6-12 months of data
3. Create payment status pie/donut chart showing invoice distribution
4. Display recent invoices table (last 5-10 invoices)
5. Implement date range filter (this month, quarter, year, custom)
6. Create dashboard-store for state caching and management
7. Ensure all charts are responsive and mobile-friendly
8. Add loading skeletons for all dashboard sections

**Non-Goals:**
1. Real-time updates (WebSocket/polling) - defer to future enhancement
2. Export dashboard data (PDF/CSV) - defer to future enhancement
3. Custom date range picker - use simple dropdown for MVP
4. Comparison with previous periods (MoM, YoY growth) - defer
5. Goal/target setting and tracking - defer to Pro tier
6. Multiple dashboard views/templates - single view for MVP

## Decisions

### Decision 1: Chart Library - Recharts

**Decision:** Use Recharts 2.x for all dashboard charts.

**Rationale:**
- Specified in project tech stack
- React-native, works seamlessly with Next.js
- Declarative API, easy to customize
- Responsive charts with built-in tooltips
- Good TypeScript support
- Active maintenance and community

**Implementation:**
```bash
npm install recharts
```

**Chart Types:**
- Monthly Revenue: Line chart or bar chart (user preference)
- Payment Status: Pie chart or donut chart
- Top Clients: Horizontal bar chart

**Alternatives Considered:**
- Chart.js: Rejected - requires react-chartjs-2 wrapper, less React-native
- Victory Charts: Rejected - smaller community, less documentation
- D3: Rejected - too low-level, steep learning curve

---

### Decision 2: Data Fetching Strategy

**Decision:** Fetch dashboard data client-side with React Query pattern using Zustand.

**Rationale:**
- Dashboard data is user-specific (can't statically generate)
- Needs to refresh on date filter change
- Zustand store provides caching and deduplication
- Consistent with project state management pattern

**Implementation:**
```typescript
// In dashboard-store.ts
interface DashboardState {
  metrics: DashboardMetrics | null
  monthlyData: MonthlyRevenue[]
  isLoading: boolean
  dateRange: DateRange
  fetchMetrics: () => Promise<void>
  setDateRange: (range: DateRange) => void
}
```

**Alternatives Considered:**
- Server Components only: Rejected - can't handle interactive filtering well
- React Query library: Rejected - adds dependency, Zustand already in use
- SWR: Rejected - Zustand provides more control over state

---

### Decision 3: Dashboard Layout Structure

**Decision:** Grid-based layout with cards for metrics and charts.

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  Date Range Filter                          [Refresh]│
├─────────────────────────────────────────────────────┤
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│  │ Total   │ │ Paid    │ │ Pending │ │ Overdue │   │
│  │ $12,450 │ │ $8,200  │ │ $3,500  │ │ $750    │   │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘   │
├───────────────────────────┬─────────────────────────┤
│  Monthly Revenue Chart    │  Payment Status Chart   │
│  (Line/Bar)               │  (Pie/Donut)            │
│                           │                         │
├───────────────────────────┴─────────────────────────┤
│  Recent Invoices Table                              │
│  ┌─────────────────────────────────────────────┐   │
│  │ INV-001 | Client A | $500 | Paid ✅        │   │
│  │ INV-002 | Client B | $350 | Pending ⏳     │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Rationale:**
- Metrics first (most important info at top)
- Charts side-by-side (efficient use of space)
- Recent invoices at bottom (detailed data)
- Responsive: stacks on mobile

**Alternatives Considered:**
- Single column layout: Rejected - wastes horizontal space
- Tabs for charts/table: Rejected - users want to see everything
- Sidebar with filters: Rejected - filters are simple, don't need sidebar

---

### Decision 4: Date Range Filter Implementation

**Decision:** Simple dropdown with preset ranges + custom range modal.

**Preset Options:**
- This Month
- Last 3 Months (Quarter)
- Last 6 Months
- This Year
- Custom Range (opens modal)

**Rationale:**
- Most users use preset ranges (80/20 rule)
- Custom range for power users
- Dropdown is simple and familiar
- Modal for custom range keeps UI clean

**Implementation:**
```typescript
type DateRange = 
  | 'this_month'
  | 'last_3_months'
  | 'last_6_months'
  | 'this_year'
  | { type: 'custom'; start: string; end: string }
```

**Alternatives Considered:**
- Date picker always visible: Rejected - takes too much space
- Only custom range: Rejected - most users want presets
- URL query params: Good for sharing, add later

---

### Decision 5: Loading States and Skeletons

**Decision:** Use shadcn/ui Skeleton component for all dashboard sections.

**Skeleton Layout:**
- Metrics cards: 4 skeleton cards matching card dimensions
- Charts: Skeleton rectangles matching chart aspect ratios
- Table: Skeleton rows matching table structure

**Rationale:**
- Better UX than spinner (shows layout structure)
- Perceived performance improvement
- Consistent with shadcn/ui design system
- Easy to implement with shadcn Skeleton component

**Alternatives Considered:**
- Single spinner: Rejected - doesn't show layout, worse UX
- No loading state: Rejected - dashboard fetches data, needs loading
- Progressive loading: Rejected - overkill for MVP

---

### Decision 6: Responsive Design Strategy

**Decision:** Mobile-first responsive design with breakpoints.

**Breakpoints:**
- Mobile (< 640px): Single column, stacked cards, vertical charts
- Tablet (640px - 1024px): 2x2 metric grid, charts stacked
- Desktop (> 1024px): 4x1 metric grid, charts side-by-side

**Chart Responsiveness:**
- Use `ResponsiveContainer` from Recharts
- Set aspect ratios, not fixed dimensions
- Hide some labels on mobile to prevent crowding

**Rationale:**
- Freelancers use multiple devices (laptop, phone, tablet)
- Dashboard must be usable on all screen sizes
- Recharts ResponsiveContainer handles most work

**Alternatives Considered:**
- Desktop only: Rejected - violates multi-device requirement
- Separate mobile dashboard: Rejected - maintenance burden

---

## Risks / Trade-offs

### Risk 1: Chart Performance with Large Datasets

**Risk:** Monthly revenue chart may be slow with 2+ years of data (24+ data points).

**Mitigation:**
- Limit default view to last 6 months
- Aggregate older data by quarter/year
- Use React.memo for chart components
- Consider server-side aggregation for very large datasets

---

### Risk 2: Supabase View Performance

**Risk:** Dashboard views may be slow without proper indexes.

**Mitigation:**
- Verify indexes on `user_id`, `created_at`, `status` columns
- Monitor query performance in Supabase dashboard
- Add materialized views if needed (future optimization)
- Cache results in Zustand store to prevent refetching

---

### Risk 3: Chart Accessibility

**Risk:** Charts may not be accessible (screen readers, keyboard navigation).

**Mitigation:**
- Add aria-labels to all charts
- Provide data tables as alternative (hidden, accessible via screen reader)
- Use high contrast colors for charts
- Add text summaries for key insights

---

### Risk 4: Timezone Handling

**Risk:** Revenue calculations may be incorrect across timezones.

**Mitigation:**
- Store all dates in UTC in database
- Convert to user's local timezone for display
- Use date-fns or dayjs for timezone-safe date operations
- Document timezone behavior in user guide

---

### Risk 5: Empty State for New Users

**Risk:** New users with no invoices see empty dashboard (confusing).

**Mitigation:**
- Add empty state with "Create your first invoice" CTA
- Show demo data or tooltips explaining what will appear
- Link to invoice creation page
- Welcome message for first-time users

---

## Migration Plan

### Step 1: Install Dependencies

```bash
cd app
npm install recharts
```

### Step 2: Create Dashboard Store

Create `src/stores/dashboard-store.ts`:
- Define state interface
- Implement fetch actions
- Add date range state
- Add caching logic

### Step 3: Create Dashboard Hook

Create `src/hooks/use-dashboard.ts`:
- Wrap store actions
- Add error handling
- Add loading states
- Return typed data

### Step 4: Create Chart Components

Create `src/components/dashboard/`:
- `revenue-chart.tsx` - Monthly revenue line/bar chart
- `payment-status-chart.tsx` - Pie/donut chart
- `metrics-cards.tsx` - Revenue overview cards
- `recent-invoices.tsx` - Recent invoices table

### Step 5: Update Dashboard Page

Update `src/app/(dashboard)/dashboard/page.tsx`:
- Import components
- Add date range filter
- Implement grid layout
- Add loading skeletons

### Step 6: Test and Polish

- Test with sample data
- Test responsive design
- Test loading states
- Test empty state
- Fix any visual issues

### Step 7: Performance Optimization

- Add React.memo where needed
- Verify indexes on database
- Test with large datasets
- Optimize chart rendering

---

## Rollback Strategy

If issues arise:

1. **Revert dashboard page:**
   ```bash
   git checkout src/app/(dashboard)/dashboard/page.tsx
   ```

2. **Remove new components:**
   ```bash
   rm -rf src/components/dashboard/
   rm src/stores/dashboard-store.ts
   rm src/hooks/use-dashboard.ts
   ```

3. **Uninstall Recharts:**
   ```bash
   npm uninstall recharts
   ```

4. **Restore from git:**
   ```bash
   git checkout .
   ```

---

## Open Questions

1. **Should we add export functionality?**
   - Export dashboard as PDF or image
   - Pro: Users can save/share reports
   - Con: Adds complexity, defer to Pro tier
   - **Decision:** Defer to future enhancement

2. **Should we add comparison metrics?**
   - Show MoM (Month over Month) growth
   - Pro: More insights for users
   - Con: More complex calculations, defer
   - **Decision:** Defer to future enhancement

3. **Which chart type for monthly revenue?**
   - Line chart: Shows trend better
   - Bar chart: Easier to compare individual months
   - **Decision:** Line chart default, add toggle later

4. **Should we poll for real-time updates?**
   - Auto-refresh every 30 seconds
   - Pro: Always up-to-date
   - Con: More server load, complexity
   - **Decision:** No polling for MVP, manual refresh only

5. **Custom date range: which component?**
   - shadcn/ui Calendar (if available)
   - React DatePicker library
   - Native HTML date inputs
   - **Decision:** Native HTML inputs for MVP (no extra dependency)
