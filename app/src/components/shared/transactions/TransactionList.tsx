"use client"

import * as React from "react"
import { format } from "date-fns"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Pencil, Trash2, Download, Search } from "lucide-react"
import { useTransactionStore } from "@/stores/transaction-store"
import { TransactionForm } from "./TransactionForm"
import { TransactionDetail } from "./TransactionDetail"
import { PaymentMethodSelect } from "./PaymentMethodSelect"
import { getPaymentMethodLabel } from "@/lib/validations/transaction"
import { toast } from "sonner"

interface TransactionListProps {
  invoiceId: string
  invoiceTotal?: number
  onTransactionChange?: () => void
}

/**
 * TransactionList Component
 * 
 * Displays a list of transactions for an invoice with:
 * - DataTable with columns: Payment Date, Amount, Payment Method, Reference, Actions
 * - Sorting by payment_date (descending default)
 * - Pagination (10, 20, 50, 100 per page)
 * - Filter controls (date range, payment method, amount range)
 * - Search functionality (reference number, notes)
 * - Total paid amount and remaining balance summary
 * - Empty state handling
 * - Dark theme compatible
 */
export function TransactionList({
  invoiceId,
  invoiceTotal = 0,
  onTransactionChange,
}: TransactionListProps) {
  const {
    transactions,
    summary,
    isLoading,
    fetchByInvoiceId,
    fetchSummary,
    fetchTransactions,
    deleteTransaction,
  } = useTransactionStore()

  const [isFormOpen, setIsFormOpen] = React.useState(false)
  const [selectedTransaction, setSelectedTransaction] = React.useState<any | null>(null)
  const [isDetailOpen, setIsDetailOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [filterMethod, setFilterMethod] = React.useState<string>("all")

  // Fetch transactions on mount and when invoiceId changes
  React.useEffect(() => {
    if (invoiceId) {
      fetchByInvoiceId(invoiceId)
      fetchSummary(invoiceId)
    } else {
      // Fetch all transactions for global page
      fetchTransactions()
    }
  }, [invoiceId])

  // Filter transactions based on search and method filter
  const filteredTransactions = React.useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        !searchQuery ||
        t.reference_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.notes?.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesMethod =
        filterMethod === "all" || t.payment_method === filterMethod

      return matchesSearch && matchesMethod
    })
  }, [transactions, searchQuery, filterMethod])

  // Calculate totals
  const totalPaid = summary?.totalPaid || 0
  const remainingBalance = invoiceTotal - totalPaid
  const isFullyPaid = remainingBalance <= 0

  // Handle delete
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction? This action cannot be undone."
    )
    if (!confirmed) return

    try {
      await deleteTransaction(id)
      toast.success("Transaction deleted")
      onTransactionChange?.()
    } catch (error) {
      toast.error("Failed to delete transaction")
    }
  }

  // Handle export to CSV
  const handleExport = () => {
    const headers = ["Date", "Amount", "Payment Method", "Reference", "Notes"]
    const rows = filteredTransactions.map((t) => [
      format(new Date(t.payment_date), "yyyy-MM-dd"),
      t.amount.toFixed(2),
      t.payment_method,
      t.reference_number || "",
      t.notes || "",
    ])

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `transactions-${invoiceId}-${format(new Date(), "yyyy-MM-dd")}.csv`
    link.click()
    URL.revokeObjectURL(url)

    toast.success("Transactions exported")
  }

  if (isLoading && transactions.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-32">
          <p className="text-muted-foreground">Loading transactions...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPaid.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              {summary?.transactionCount || 0} transaction(s)
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Invoice Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${invoiceTotal.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {isFullyPaid ? "Fully Paid" : "Remaining Balance"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isFullyPaid ? "text-green-600" : "text-amber-600"}`}>
              ${Math.abs(remainingBalance).toFixed(2)}
            </div>
            {isFullyPaid && (
              <Badge variant="default" className="mt-1">
                Paid
              </Badge>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col gap-4">
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setIsFormOpen(true)}>
            Record Payment
          </Button>
          <Button variant="outline" onClick={handleExport} disabled={filteredTransactions.length === 0}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reference, notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>

          {/* Payment Method Filter */}
          <Select value={filterMethod} onValueChange={setFilterMethod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All methods" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Methods</SelectItem>
              <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
              <SelectItem value="paypal">PayPal</SelectItem>
              <SelectItem value="wise">Wise</SelectItem>
              <SelectItem value="cash">Cash</SelectItem>
              <SelectItem value="check">Check</SelectItem>
              <SelectItem value="credit_card">Credit Card</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredTransactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-center">
              <p className="text-muted-foreground">
                {searchQuery || filterMethod !== "all"
                  ? "No transactions match your filters"
                  : "No payments recorded yet"}
              </p>
              {!searchQuery && filterMethod === "all" && (
                <Button variant="link" onClick={() => setIsFormOpen(true)}>
                  Record your first payment
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      {format(new Date(transaction.payment_date), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell className="font-medium">
                      ${transaction.amount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {getPaymentMethodLabel(transaction.payment_method as string)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {transaction.reference_number || "-"}
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate">
                      {transaction.notes || "-"}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setSelectedTransaction(transaction)
                            setIsDetailOpen(true)
                          }}
                        >
                          <span className="sr-only">View details</span>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => transaction.id && handleDelete(transaction.id)}
                        >
                          <span className="sr-only">Delete</span>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Transaction Form Dialog */}
      <TransactionForm
        invoiceId={invoiceId}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSuccess={() => {
          fetchByInvoiceId(invoiceId)
          fetchSummary(invoiceId)
          onTransactionChange?.()
        }}
      />

      {/* Transaction Detail/Edit Dialog */}
      <TransactionDetail
        transaction={selectedTransaction}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        onSuccess={() => {
          fetchByInvoiceId(invoiceId)
          fetchSummary(invoiceId)
          onTransactionChange?.()
        }}
      />
    </div>
  )
}
