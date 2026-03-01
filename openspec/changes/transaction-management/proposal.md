## Why

Currently, the application lacks the ability to track payments received against invoices. This change introduces transaction management to record payment details, support multiple payment methods, and provide a complete audit trail of all financial transactions linked to invoices.

## What Changes

- Add a `transactions` table to store payment records linked to invoices
- Enable tracking of payment metadata (method, date, reference number, notes)
- Support multiple payment methods: bank transfer, PayPal, Wise, cash, and others
- Link transactions to both invoices and users for accountability
- Provide foundation for payment reconciliation and reporting features

## Capabilities

### New Capabilities

- `transaction-tracking`: Core capability to record, retrieve, and manage payment transactions for invoices
- `payment-methods`: Support for multiple payment methods with extensible configuration (bank_transfer, paypal, wise, cash, etc.)
- `transaction-history`: View and filter transaction history per invoice for reconciliation and auditing

### Modified Capabilities

- None (this is a new feature area with no existing capability modifications)

## Impact

- **Database**: New `transactions` table with foreign keys to `invoices` and `users`
- **Backend**: New API routes for transaction CRUD operations under `/api/v1/admin/transactions/`
- **Frontend**: New UI components for viewing and adding transactions on invoice detail pages
- **State Management**: New Zustand store for transaction state
- **Validation**: New Zod schemas for transaction data validation
- **Dependencies**: Requires existing authentication and invoice management capabilities
