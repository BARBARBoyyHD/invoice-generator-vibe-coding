import { NextRequest } from 'next/server'
import { renderToBuffer } from '@react-pdf/renderer'
import { createInvoicePDFDocument } from '@/components/invoices/shared/invoice-pdf-document'
import { getInvoiceAction } from '@/actions/invoices'

/**
 * GET /api/invoices/[id]/pdf
 *
 * Generate and download PDF invoice
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    console.log('Generating PDF for invoice:', id)

    // Fetch invoice
    const result = await getInvoiceAction(id)

    if (!result.success || !result.data) {
      console.error('Invoice not found:', id)
      return Response.json(
        { error: 'Invoice not found' },
        { status: 404 }
      )
    }

    console.log('Invoice fetched, generating PDF...')

    // Generate PDF
    const pdf = await renderToBuffer(
      createInvoicePDFDocument(result.data)
    )

    console.log('PDF generated, size:', pdf.length, 'bytes')

    // Convert Buffer to Uint8Array for Response
    const pdfBytes = new Uint8Array(pdf)

    // Return PDF as blob with proper headers
    return new Response(pdfBytes, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="invoice-${id}.pdf"`,
        'Content-Length': pdfBytes.length.toString(),
        // Prevent caching issues
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        // Help prevent download manager interception
        'X-Content-Type-Options': 'nosniff',
        'Accept-Ranges': 'bytes',
      },
    })
  } catch (error) {
    console.error('Error generating PDF:', error)
    return Response.json(
      { error: 'Failed to generate PDF', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
