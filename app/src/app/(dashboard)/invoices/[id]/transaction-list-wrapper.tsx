"use client"

import * as React from "react"
import { TransactionList } from "@/components/shared/transactions/TransactionList"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TransactionListWrapperProps {
  invoiceId: string
  invoiceTotal: number
}

/**
 * TransactionListWrapper Component
 * 
 * Client component wrapper for TransactionList.
 * Allows using the client-side TransactionList in a server component page.
 */
export function TransactionListWrapper({
  invoiceId,
  invoiceTotal,
}: TransactionListWrapperProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment History</CardTitle>
      </CardHeader>
      <CardContent>
        <TransactionList
          invoiceId={invoiceId}
          invoiceTotal={invoiceTotal}
        />
      </CardContent>
    </Card>
  )
}
