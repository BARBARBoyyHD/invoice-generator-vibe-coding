import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from '@react-pdf/renderer'

// Invoice type matching the transformed data from getInvoiceAction
export interface Invoice {
  id: string
  invoiceNumber: string
  invoiceDate: string
  dueDate: string
  clientId?: string
  clientName: string
  clientEmail?: string
  clientAddress?: string
  clientPhone?: string
  items: Array<{
    description: string
    quantity: number
    rate: number
  }>
  subtotal: number
  taxRate: number
  taxAmount: number
  useDpPercentage: boolean
  dpPercentage: number
  dpFixedAmount: number
  dpAmount: number
  total: number
  status: string
  paymentTerms?: string
  notes?: string
  createdAt: string
  updatedAt: string
  amount_paid?: number
  balance_due?: number
}

const styles = StyleSheet.create({
  page: {
    fontSize: 11,
    paddingTop: 30,
    paddingBottom: 30,
    paddingHorizontal: 40,
    lineHeight: 1.5,
  },
  header: {
    marginBottom: 20,
  },
  invoiceTitle: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: '#2563eb',
    marginBottom: 5,
  },
  invoiceNumber: {
    fontSize: 14,
    color: '#6b7280',
  },
  headerRow: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  companySection: {
    flex: 1,
  },
  datesSection: {
    flex: 1,
    textAlign: 'right' as const,
  },
  sectionTitle: {
    fontSize: 10,
    color: '#6b7280',
    marginBottom: 5,
    textTransform: 'uppercase' as const,
  },
  text: {
    marginBottom: 3,
  },
  clientSection: {
    marginBottom: 30,
  },
  table: {
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row' as const,
    backgroundColor: '#f3f4f6',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tableRow: {
    flexDirection: 'row' as const,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tableCol: {
    flex: 1,
  },
  tableCell: {
    fontSize: 10,
  },
  totalsSection: {
    width: '50%',
    marginLeft: 'auto',
  },
  totalRow: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  totalLabel: {
    fontSize: 10,
    color: '#6b7280',
  },
  totalValue: {
    fontSize: 10,
    fontWeight: 'bold' as const,
  },
  grandTotal: {
    backgroundColor: '#f3f4f6',
    borderTopWidth: 2,
    borderTopColor: '#2563eb',
  },
  grandTotalLabel: {
    fontSize: 12,
    fontWeight: 'bold' as const,
    color: '#2563eb',
  },
  grandTotalValue: {
    fontSize: 12,
    fontWeight: 'bold' as const,
    color: '#2563eb',
  },
  notesSection: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  notesTitle: {
    fontSize: 10,
    fontWeight: 'bold' as const,
    marginBottom: 5,
  },
  notesText: {
    fontSize: 10,
    color: '#6b7280',
    lineHeight: 1.5,
  },
  footer: {
    position: 'absolute' as const,
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center' as const,
    fontSize: 9,
    color: '#9ca3af',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 10,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 4,
    fontSize: 10,
    fontWeight: 'bold' as const,
    textTransform: 'uppercase' as const,
  },
  statusDraft: {
    backgroundColor: '#f3f4f6',
    color: '#6b7280',
  },
  statusPending: {
    backgroundColor: '#fef3c7',
    color: '#92400e',
  },
  statusPaid: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
  },
  statusOverdue: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
  },
})

/**
 * Create Invoice PDF Document
 * 
 * Returns a React PDF document element for the given invoice.
 * This function-based approach allows using PDF generation in API routes.
 */
export function createInvoicePDFDocument(invoice: Invoice) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`
  }

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case 'draft':
        return styles.statusDraft
      case 'pending':
        return styles.statusPending
      case 'paid':
        return styles.statusPaid
      case 'overdue':
        return styles.statusOverdue
      default:
        return styles.statusDraft
    }
  }

  // Calculate totals from items
  const calculatedSubtotal = invoice.items.reduce(
    (sum, item) => sum + (item.quantity * item.rate),
    0
  )
  const calculatedTaxAmount = calculatedSubtotal * (invoice.taxRate / 100)
  const calculatedTotal = calculatedSubtotal + calculatedTaxAmount - (invoice.dpAmount || 0)

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.companySection}>
              <Text style={styles.invoiceTitle}>INVOICE</Text>
              <Text style={styles.invoiceNumber}>{invoice.invoiceNumber}</Text>
            </View>
            <View style={styles.datesSection}>
              <View
                style={[
                  styles.statusBadge,
                  getStatusStyle(invoice.status),
                  { alignSelf: 'flex-end' },
                ]}
              >
                {invoice.status.toUpperCase()}
              </View>
            </View>
          </View>
        </View>

        {/* Invoice Details & Client Info */}
        <View style={styles.headerRow}>
          <View style={styles.clientSection}>
            <Text style={styles.sectionTitle}>Bill To</Text>
            <Text style={styles.text}>{invoice.clientName}</Text>
            {invoice.clientEmail && (
              <Text style={styles.text}>{invoice.clientEmail}</Text>
            )}
            {invoice.clientAddress && (
              <Text style={styles.text}>{invoice.clientAddress}</Text>
            )}
            {invoice.clientPhone && (
              <Text style={styles.text}>{invoice.clientPhone}</Text>
            )}
          </View>
          <View style={styles.datesSection}>
            <View>
              <Text style={styles.sectionTitle}>Invoice Date</Text>
              <Text style={styles.text}>{formatDate(invoice.invoiceDate)}</Text>
            </View>
            <View style={{ marginTop: 10 }}>
              <Text style={styles.sectionTitle}>Due Date</Text>
              <Text style={styles.text}>{formatDate(invoice.dueDate)}</Text>
            </View>
            {invoice.paymentTerms && (
              <View style={{ marginTop: 10 }}>
                <Text style={styles.sectionTitle}>Payment Terms</Text>
                <Text style={styles.text}>{invoice.paymentTerms}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Line Items Table */}
        <View style={styles.table}>
          {/* Table Header */}
          <View style={styles.tableHeader}>
            <View style={[styles.tableCol, { flex: 3 }]}>
              <Text style={[styles.tableCell, { fontWeight: 'bold' }]}>
                Description
              </Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={[styles.tableCell, { fontWeight: 'bold' }]}>Qty</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={[styles.tableCell, { fontWeight: 'bold' }]}>Rate</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={[styles.tableCell, { fontWeight: 'bold' }]}>
                Total
              </Text>
            </View>
          </View>

          {/* Table Rows */}
          {invoice.items.map((item: any, index: number) => (
            <View key={index} style={styles.tableRow}>
              <View style={[styles.tableCol, { flex: 3 }]}>
                <Text style={styles.tableCell}>{item.description}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{item.quantity}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>{formatCurrency(item.rate)}</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>
                  {formatCurrency(item.quantity * item.rate)}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsSection}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>{formatCurrency(calculatedSubtotal)}</Text>
          </View>
          {invoice.taxRate > 0 && (
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Tax ({invoice.taxRate}%)</Text>
              <Text style={styles.totalValue}>
                {formatCurrency(calculatedTaxAmount)}
              </Text>
            </View>
          )}
          {invoice.dpAmount && invoice.dpAmount > 0 && (
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Down Payment</Text>
              <Text style={styles.totalValue}>
                -{formatCurrency(invoice.dpAmount)}
              </Text>
            </View>
          )}
          <View style={[styles.totalRow, styles.grandTotal]}>
            <Text style={styles.grandTotalLabel}>Total</Text>
            <Text style={styles.grandTotalValue}>
              {formatCurrency(calculatedTotal)}
            </Text>
          </View>
          {invoice.amount_paid && invoice.amount_paid > 0 && (
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Amount Paid</Text>
              <Text style={styles.totalValue}>
                {formatCurrency(invoice.amount_paid)}
              </Text>
            </View>
          )}
          {invoice.balance_due && invoice.balance_due > 0 && (
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Balance Due</Text>
              <Text style={styles.totalValue}>
                {formatCurrency(calculatedTotal - (invoice.amount_paid || 0))}
              </Text>
            </View>
          )}
        </View>

        {/* Notes */}
        {invoice.notes && (
          <View style={styles.notesSection}>
            <Text style={styles.notesTitle}>Notes</Text>
            <Text style={styles.notesText}>{invoice.notes}</Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text>
            Generated on {new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        </View>
      </Page>
    </Document>
  )
}
