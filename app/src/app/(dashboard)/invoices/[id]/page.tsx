import { notFound } from 'next/navigation'
import { getInvoiceAction } from '@/actions/invoices'
import { InvoiceStatusBadge } from '@/components/invoices/shared/invoice-status-badge'
import { InvoiceNumberDisplay } from '@/components/invoices/shared/invoice-number-display'
import { InvoiceCalculationsDisplay } from '@/components/invoices/shared/invoice-calculations'
import { InvoiceActionsMenu } from '@/components/invoices/shared/invoice-actions-menu'
import { TransactionListWrapper } from './transaction-list-wrapper'
import { DownloadInvoiceButton } from '@/components/invoices/shared/download-invoice-button'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatCurrency, formatDate } from '@/lib/utils/format'
import { ArrowLeft, Pencil, Download, Trash2, CheckCircle } from 'lucide-react'
import Link from 'next/link'

interface InvoiceDetailPageProps {
  params: Promise<{ id: string }>
}

/**
 * Invoice Detail Page
 * 
 * Displays full invoice details in read-only view.
 * Server Component for initial fetch.
 */
export default async function InvoiceDetailPage({ params }: InvoiceDetailPageProps) {
  const { id } = await params
  
  try {
    const result = await getInvoiceAction(id)
    
    if (!result.success || !result.data) {
      notFound()
    }
    
    const invoice = result.data

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <Link href="/invoices">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <InvoiceNumberDisplay 
                invoiceNumber={invoice.invoiceNumber} 
                className="text-2xl font-bold"
              />
            </div>
            <p className="text-muted-foreground ml-12">
              Created {formatDate(invoice.createdAt)}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <InvoiceStatusBadge status={invoice.status} />
            <InvoiceActionsMenu
              invoiceId={invoice.id}
              status={invoice.status}
            />
          </div>
        </div>

        {/* Invoice Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Client Info */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4">Bill To</h3>
              <p className="font-medium text-lg">{invoice.clientName}</p>
              {invoice.clientEmail && (
                <p className="text-muted-foreground">{invoice.clientEmail}</p>
              )}
              {invoice.clientAddress && (
                <p className="text-muted-foreground whitespace-pre-line">
                  {invoice.clientAddress}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Invoice Details */}
          <Card>
            <CardContent className="pt-6 space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Invoice Date</p>
                <p className="font-medium">{formatDate(invoice.invoiceDate)}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Due Date</p>
                <p className={`font-medium ${
                  invoice.status === 'overdue' ? 'text-red-500' : ''
                }`}>
                  {formatDate(invoice.dueDate)}
                </p>
              </div>
              {invoice.paymentTerms && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground">Payment Terms</p>
                    <p className="text-muted-foreground">{invoice.paymentTerms}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Line Items */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Line Items</h3>
            <div className="space-y-3">
              {invoice.items.map((item: any, index: number) => (
                <div key={index} className="flex justify-between items-start py-3 border-b last:border-0">
                  <div className="space-y-1">
                    <p className="font-medium">{item.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.quantity} × {formatCurrency(item.rate)}
                    </p>
                  </div>
                  <p className="font-semibold">
                    {formatCurrency(item.quantity * item.rate)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Calculations */}
        <div className="flex justify-end">
          <div className="w-full md:w-96">
            <InvoiceCalculationsDisplay
              calculations={{
                subtotal: invoice.subtotal,
                taxRate: invoice.taxRate,
                taxAmount: invoice.taxAmount,
                dpAmount: invoice.dpAmount,
                total: invoice.total,
              }}
            />
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">Notes</h3>
              <p className="text-muted-foreground">{invoice.notes}</p>
            </CardContent>
          </Card>
        )}

        {/* Transaction History */}
        <TransactionListWrapper
          invoiceId={invoice.id}
          invoiceTotal={invoice.total}
        />

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          {invoice.status === 'draft' && (
            <Button asChild>
              <Link href={`/invoices/${invoice.id}/edit`}>
                <Pencil className="h-4 w-4 mr-2" />
                Edit Invoice
              </Link>
            </Button>
          )}
          {invoice.status === 'pending' && (
            <Button>
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark as Paid
            </Button>
          )}
          <DownloadInvoiceButton invoiceId={invoice.id} />
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error fetching invoice:', error)
    notFound()
  }
}
