'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { toast } from 'sonner'

interface DownloadInvoiceButtonProps {
  invoiceId: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  showLabel?: boolean
}

/**
 * Download Invoice Button Component
 *
 * Generates and downloads a PDF invoice when clicked.
 * Uses the API route /api/invoices/[id]/pdf to generate the PDF.
 * 
 * Note: If you're using Internet Download Manager (IDM) or similar,
 * it may intercept the download. If downloads are failing, try:
 * 1. Temporarily disable IDM
 * 2. Or use the browser's native download manager
 */
export function DownloadInvoiceButton({
  invoiceId,
  variant = 'outline',
  size = 'default',
  showLabel = true,
}: DownloadInvoiceButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)

    try {
      // Fetch PDF from API route
      const response = await fetch(`/api/invoices/${invoiceId}/pdf`)

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to generate PDF')
      }

      // Get PDF blob
      const blob = await response.blob()
      
      // Validate blob size
      if (blob.size === 0) {
        throw new Error('Generated PDF is empty. This may be caused by download managers like IDM. Try disabling IDM temporarily or use browser download.')
      }

      const url = URL.createObjectURL(blob)

      // Create download link
      const link = document.createElement('a')
      link.href = url
      link.download = `invoice-${invoiceId}.pdf`
      link.setAttribute('download', `invoice-${invoiceId}.pdf`)
      
      // Add to document
      document.body.appendChild(link)
      
      // Click the link to trigger download
      link.click()
      
      // Clean up
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      toast.success('Invoice downloaded successfully')
    } catch (error) {
      console.error('Download error:', error)
      toast.error(error instanceof Error ? error.message : 'Failed to download invoice')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleDownload}
      disabled={isDownloading}
    >
      <Download className="h-4 w-4" />
      {showLabel && (
        <span className="ml-2">
          {isDownloading ? 'Generating...' : 'Download PDF'}
        </span>
      )}
    </Button>
  )
}
