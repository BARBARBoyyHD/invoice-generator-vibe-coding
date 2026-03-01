import { InvoiceForm } from '@/components/invoices/invoice-form/invoice-form'

/**
 * New Invoice Page
 * 
 * Invoice creation form with multi-step wizard.
 */
export default function NewInvoicePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Create Invoice</h1>
        <p className="text-muted-foreground mt-1">
          Create a new invoice for your client
        </p>
      </div>

      <div className="border rounded-lg p-6 bg-card">
        <InvoiceForm />
      </div>
    </div>
  )
}
