/**
 * Database Types
 * 
 * Auto-generated from Supabase schema for project: sbtztxhgfpxblzbvoulh
 * 
 * To regenerate after schema changes:
 * ```bash
 * npx supabase gen types typescript --project-id sbtztxhgfpxblzbvoulh --schema public > src/types/database.ts
 * ```
 * 
 * Note: Requires Supabase CLI authentication. Run `npx supabase login` first.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          company_name: string | null
          address: string | null
          phone: string | null
          tax_id: string | null
          currency: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          company_name?: string | null
          address?: string | null
          phone?: string | null
          tax_id?: string | null
          currency?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          company_name?: string | null
          address?: string | null
          phone?: string | null
          tax_id?: string | null
          currency?: string
          created_at?: string
          updated_at?: string
        }
      }
      clients: {
        Row: {
          id: string
          user_id: string
          name: string
          email: string | null
          phone: string | null
          company: string | null
          address: string | null
          tax_id: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          email?: string | null
          phone?: string | null
          company?: string | null
          address?: string | null
          tax_id?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          email?: string | null
          phone?: string | null
          company?: string | null
          address?: string | null
          tax_id?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      invoices: {
        Row: {
          id: string
          user_id: string
          invoice_number: string
          client_id: string | null
          client_name: string
          client_email: string | null
          status: string
          currency: string
          subtotal: number
          tax_rate: number
          tax_amount: number
          total: number
          amount_paid: number
          balance_due: number
          payment_type: string
          payment_percentage: number
          due_date: string | null
          items: Json
          terms: string | null
          notes: string | null
          template_id: string
          metadata: Json | null
          created_at: string
          updated_at: string
          paid_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          invoice_number: string
          client_id?: string | null
          client_name: string
          client_email?: string | null
          status?: string
          currency?: string
          subtotal?: number
          tax_rate?: number
          tax_amount?: number
          total?: number
          amount_paid?: number
          balance_due?: number
          payment_type?: string
          payment_percentage?: number
          due_date?: string | null
          items?: Json
          terms?: string | null
          notes?: string | null
          template_id?: string
          metadata?: Json | null
          created_at?: string
          updated_at?: string
          paid_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          invoice_number?: string
          client_id?: string | null
          client_name?: string
          client_email?: string | null
          status?: string
          currency?: string
          subtotal?: number
          tax_rate?: number
          tax_amount?: number
          total?: number
          amount_paid?: number
          balance_due?: number
          payment_type?: string
          payment_percentage?: number
          due_date?: string | null
          items?: Json
          terms?: string | null
          notes?: string | null
          template_id?: string
          metadata?: Json | null
          created_at?: string
          updated_at?: string
          paid_at?: string | null
        }
      }
      transactions: {
        Row: {
          id: string
          invoice_id: string
          user_id: string
          amount: number
          payment_method: string | null
          payment_date: string
          reference_number: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          invoice_id: string
          user_id: string
          amount: number
          payment_method?: string | null
          payment_date: string
          reference_number?: string | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          invoice_id?: string
          user_id?: string
          amount?: number
          payment_method?: string | null
          payment_date?: string
          reference_number?: string | null
          notes?: string | null
          created_at?: string
        }
      }
      receipts: {
        Row: {
          id: string
          transaction_id: string
          user_id: string
          file_name: string
          file_path: string
          file_url: string | null
          file_type: string
          file_size: number
          uploaded_at: string
        }
        Insert: {
          id?: string
          transaction_id: string
          user_id: string
          file_name: string
          file_path: string
          file_url?: string | null
          file_type: string
          file_size: number
          uploaded_at?: string
        }
        Update: {
          id?: string
          transaction_id?: string
          user_id?: string
          file_name?: string
          file_path?: string
          file_url?: string | null
          file_type?: string
          file_size?: number
          uploaded_at?: string
        }
      }
      audit_logs: {
        Row: {
          id: string
          user_id: string | null
          action: string
          resource_type: string | null
          resource_id: string | null
          old_value: Json | null
          new_value: Json | null
          ip_address: string | null
          user_agent: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          action: string
          resource_type?: string | null
          resource_id?: string | null
          old_value?: Json | null
          new_value?: Json | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          action?: string
          resource_type?: string | null
          resource_id?: string | null
          old_value?: Json | null
          new_value?: Json | null
          ip_address?: string | null
          user_agent?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      dashboard_revenue: {
        Row: {
          user_id: string | null
          paid_count: number | null
          paid_revenue: number | null
          pending_count: number | null
          pending_revenue: number | null
          overdue_count: number | null
          overdue_revenue: number | null
          total_invoices: number | null
          total_revenue: number | null
        }
      }
      monthly_revenue: {
        Row: {
          user_id: string | null
          month: string | null
          invoice_count: number | null
          total_revenue: number | null
          paid_revenue: number | null
        }
      }
      top_clients: {
        Row: {
          user_id: string | null
          client_id: string | null
          client_name: string | null
          invoice_count: number | null
          total_revenue: number | null
          paid_revenue: number | null
        }
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

/**
 * Type helpers for easier usage
 */
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type InsertTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type UpdateTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']

// Common type aliases
export type User = Tables<'users'>
export type InsertUser = InsertTables<'users'>
export type Client = Tables<'clients'>
export type InsertClient = InsertTables<'clients'>
export type Invoice = Tables<'invoices'>
export type InsertInvoice = InsertTables<'invoices'>
export type Transaction = Tables<'transactions'>
export type InsertTransaction = InsertTables<'transactions'>
export type Receipt = Tables<'receipts'>
export type InsertReceipt = InsertTables<'receipts'>
export type AuditLog = Tables<'audit_logs'>
export type InsertAuditLog = InsertTables<'audit_logs'>
