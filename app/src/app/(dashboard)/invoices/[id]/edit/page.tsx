import { notFound } from 'next/navigation'
import { getInvoiceAction } from '@/actions/invoices'
import { EditInvoiceForm } from '@/components/invoices/invoice-form/edit-invoice-form'

interface EditInvoicePageProps {
  params: Promise<{ id: string }>
}

/**
 * Edit Invoice Page
 * 
 * Loads existing invoice data into the form for editing.
 * Status-based restrictions apply (paid invoices are locked).
 */
export default async function EditInvoicePage({ params }: EditInvoicePageProps) {
  const { id } = await params
  
  try {
    const result = await getInvoiceAction(id)
    
    if (!result.success || !result.data) {
      notFound()
    }
    
    const invoice = result.data
    
    // Check if invoice is paid (locked)
    if (invoice.status === 'paid') {
      // Still render the page but with locked state
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Edit Invoice</h1>
            <p className="text-muted-foreground mt-1">
              Invoice {invoice.invoiceNumber}
            </p>
          </div>

          <div className="border rounded-lg p-6 bg-card">
            <div className="text-center py-8">
              <p className="text-lg font-medium mb-2">Invoice is Locked</p>
              <p className="text-muted-foreground">
                Paid invoices cannot be edited. If you need to make changes, 
                please contact support.
              </p>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Edit Invoice</h1>
          <p className="text-muted-foreground mt-1">
            {invoice.invoiceNumber} - {invoice.clientName}
          </p>
        </div>

        <div className="border rounded-lg p-6 bg-card">
          <EditInvoiceForm initialData={invoice} />
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error fetching invoice:', error)
    notFound()
  }
}
