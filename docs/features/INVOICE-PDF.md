# Invoice PDF Generation

This feature allows users to download invoices as professional PDF documents.

## Features

- **Professional Design**: Clean, modern invoice layout
- **Automatic Formatting**: Dates, currency, and numbers formatted correctly
- **Status Badge**: Shows invoice status (Draft, Pending, Paid, Overdue)
- **Complete Details**: Client info, line items, taxes, down payments, totals
- **Payment Tracking**: Shows amount paid and balance due
- **Footer**: Generation date for record-keeping

## How It Works

### Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    User Clicks Download                      │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  DownloadInvoiceButton (Client Component)                    │
│  - Triggers fetch to /api/invoices/[id]/pdf                 │
│  - Handles loading state                                     │
│  - Downloads PDF blob                                        │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  API Route: /api/invoices/[id]/pdf                          │
│  - Fetches invoice data                                      │
│  - Generates PDF using @react-pdf/renderer                   │
│  - Returns PDF as downloadable response                      │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│  Invoice PDF Document                                        │
│  - Professional invoice template                             │
│  - Includes all invoice details                              │
│  - Styled with StyleSheet                                    │
└─────────────────────────────────────────────────────────────┘
```

## Components

### 1. DownloadInvoiceButton

**Location:** `src/components/invoices/shared/download-invoice-button.tsx`

Client component that handles the PDF download interaction.

```tsx
<DownloadInvoiceButton
  invoiceId={invoice.id}
  variant="outline"
  size="default"
  showLabel={true}
/>
```

**Props:**
- `invoiceId` (required): ID of the invoice to download
- `variant`: Button variant ('default' | 'outline' | 'ghost')
- `size`: Button size ('default' | 'sm' | 'lg' | 'icon')
- `showLabel`: Show text label next to icon

### 2. InvoiceActionsMenu

**Location:** `src/components/invoices/shared/invoice-actions-menu.tsx`

Dropdown menu with context-aware actions including PDF download.

**Status-based availability:**
- **Draft**: No download (invoice not finalized)
- **Pending**: Download available
- **Paid**: Download available
- **Overdue**: Download available

### 3. Invoice PDF Document

**Location:** `src/components/invoices/shared/invoice-pdf-document.tsx`

PDF template that defines the invoice layout and styling.

**Sections:**
1. Header with invoice title and number
2. Status badge
3. Client information ("Bill To")
4. Invoice dates and payment terms
5. Line items table
6. Financial calculations (subtotal, tax, DP, total)
7. Payment summary (amount paid, balance due)
8. Notes section
9. Footer with generation date

### 4. API Route

**Location:** `src/app/api/invoices/[id]/pdf/route.ts`

Server-side PDF generation endpoint.

**Request:** `GET /api/invoices/[id]/pdf`

**Response:**
- Content-Type: `application/pdf`
- Content-Disposition: `attachment; filename="invoice-[id].pdf"`
- Body: PDF binary data

## Usage

### In Invoice Detail Page

The download button is already integrated:

```tsx
// src/app/(dashboard)/invoices/[id]/page.tsx
import { DownloadInvoiceButton } from '@/components/invoices/shared/download-invoice-button'

<DownloadInvoiceButton invoiceId={invoice.id} />
```

### In Invoice List

Available through the actions menu:

```tsx
// src/components/invoices/shared/invoice-actions-menu.tsx
<InvoiceActionsMenu
  invoiceId={invoice.id}
  status={invoice.status}
  // ... other props
/>
```

### Programmatic Download

```tsx
import { DownloadInvoiceButton } from '@/components/invoices/shared/download-invoice-button'

// Use the component
<DownloadInvoiceButton invoiceId="uuid-here" />

// Or fetch directly
const response = await fetch(`/api/invoices/${invoiceId}/pdf`)
const blob = await response.blob()
// ... handle blob download
```

## Customization

### Styling

Edit the StyleSheet in `invoice-pdf-document.tsx`:

```tsx
const styles = StyleSheet.create({
  invoiceTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb', // Change brand color here
  },
  // ... more styles
})
```

### Font

Change the registered font:

```tsx
Font.register({
  family: 'Roboto', // Change font family
  src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
})
```

### Layout

Modify the document structure in `createInvoicePDFDocument()`:

```tsx
return (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Customize sections */}
    </Page>
  </Document>
)
```

## Dependencies

- `@react-pdf/renderer`: PDF generation library
- React 19+
- Next.js 15+

## File Structure

```
src/
├── app/
│   └── api/
│       └── invoices/
│           └── [id]/
│               └── pdf/
│                   └── route.ts              # API endpoint
└── components/
    └── invoices/
        └── shared/
            ├── invoice-pdf.tsx               # PDF component (for reference)
            ├── invoice-pdf-document.tsx      # PDF document generator
            ├── download-invoice-button.tsx   # Download button
            └── invoice-actions-menu.tsx      # Actions menu with download
```

## Troubleshooting

### PDF Not Downloading

1. Check browser console for errors
2. Verify invoice ID is valid
3. Ensure invoice exists in database
4. Check API route response in Network tab

### PDF Generation Fails

1. Check server logs for errors
2. Verify all invoice data is present
3. Ensure @react-pdf/renderer is installed
4. Check for TypeScript errors

### Styling Issues

1. PDF uses its own StyleSheet (not Tailwind)
2. Styles must be defined in `StyleSheet.create()`
3. Some CSS properties are not supported
4. Test with different PDF viewers

## Testing

### Manual Testing

1. Create an invoice
2. Click "Download PDF"
3. Verify:
   - PDF downloads successfully
   - All information is correct
   - Formatting looks professional
   - Totals are accurate

### Automated Testing (Future)

```tsx
// Example test (to be implemented)
describe('Invoice PDF', () => {
  it('should generate PDF for valid invoice', async () => {
    const response = await fetch('/api/invoices/test-id/pdf')
    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toBe('application/pdf')
  })
})
```

## Performance

- PDF generation: ~500ms - 2s depending on invoice complexity
- File size: ~50KB - 200KB
- Optimized with font caching
- Consider server-side caching for frequently accessed invoices

## Security

- Authentication required (via `getInvoiceAction`)
- RLS policies enforced
- Users can only download their own invoices
- No sensitive data exposed in PDF

## Future Enhancements

- [ ] Email invoice directly from PDF button
- [ ] Bulk PDF download for multiple invoices
- [ ] Custom invoice templates
- [ ] QR code for payment
- [ ] Multi-language support
- [ ] Company logo in header
- [ ] Watermark for draft invoices
- [ ] PDF/A for archival compliance

---

**Version:** 1.0  
**Created:** February 2026  
**Library:** @react-pdf/renderer v5.x
