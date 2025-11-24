"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Invoice {
  id: string
  clientName: string
  amount: number
  vatPercentage: number
  vatAmount: number
  total: number
  status: "paid" | "unpaid"
  createdAt: string
}

interface VATTrackingProps {
  invoices: Invoice[]
}

export function VATTracking({ invoices }: VATTrackingProps) {
  const totalVAT = invoices.reduce((sum, inv) => sum + inv.vatAmount, 0)
  const paidVAT = invoices.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + inv.vatAmount, 0)
  const pendingVAT = invoices.filter((inv) => inv.status === "unpaid").reduce((sum, inv) => sum + inv.vatAmount, 0)

  const totalInvoiceAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const totalWithVAT = invoices.reduce((sum, inv) => sum + inv.total, 0)

  // VAT by percentage breakdown
  const vatByPercentage = invoices.reduce(
    (acc, inv) => {
      const key = `${inv.vatPercentage}%`
      if (!acc[key]) {
        acc[key] = { percentage: inv.vatPercentage, total: 0, count: 0 }
      }
      acc[key].total += inv.vatAmount
      acc[key].count += 1
      return acc
    },
    {} as Record<string, { percentage: number; total: number; count: number }>,
  )

  const vatBreakdown = Object.values(vatByPercentage).sort((a, b) => b.total - a.total)

  // Payment tracking metrics
  const paidInvoices = invoices.filter((inv) => inv.status === "paid")
  const unpaidInvoices = invoices.filter((inv) => inv.status === "unpaid")
  const paymentRate = invoices.length > 0 ? Math.round((paidInvoices.length / invoices.length) * 100) : 0

  // Recent payments
  const recentPayments = paidInvoices
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* VAT Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-slate-400 text-sm font-medium">Total VAT</p>
              <p className="text-3xl font-bold text-purple-400">₦{totalVAT.toLocaleString()}</p>
              <p className="text-xs text-slate-500">From {invoices.length} invoices</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-slate-400 text-sm font-medium">Paid VAT</p>
              <p className="text-3xl font-bold text-green-400">₦{paidVAT.toLocaleString()}</p>
              <p className="text-xs text-slate-500">From {paidInvoices.length} paid invoices</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-slate-400 text-sm font-medium">Pending VAT</p>
              <p className="text-3xl font-bold text-amber-400">₦{pendingVAT.toLocaleString()}</p>
              <p className="text-xs text-slate-500">From {unpaidInvoices.length} unpaid invoices</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Tracking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Rate Card */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Payment Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <p className="text-slate-300">Payment Collection Rate</p>
                <span className="text-2xl font-bold text-white">{paymentRate}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-green-600 h-3 rounded-full transition-all" style={{ width: `${paymentRate}%` }} />
              </div>
              <p className="text-xs text-slate-400">
                {paidInvoices.length} of {invoices.length} invoices paid
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700">
              <div>
                <p className="text-slate-400 text-xs">Total Invoice Amount</p>
                <p className="text-lg font-bold text-white">₦{totalInvoiceAmount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs">Total with VAT</p>
                <p className="text-lg font-bold text-blue-400">₦{totalWithVAT.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* VAT Breakdown */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">VAT Breakdown by Rate</CardTitle>
          </CardHeader>
          <CardContent>
            {vatBreakdown.length === 0 ? (
              <p className="text-slate-400 text-sm">No VAT data available</p>
            ) : (
              <div className="space-y-4">
                {vatBreakdown.map((vat) => (
                  <div key={vat.percentage} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <p className="text-slate-300">{vat.percentage}% VAT</p>
                      <span className="text-sm font-bold text-white">₦{vat.total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-400">
                      <span>{vat.count} invoices</span>
                      <span>Avg: ₦{Math.round(vat.total / vat.count).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Paid Invoices */}
      {recentPayments.length > 0 && (
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentPayments.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex justify-between items-center pb-3 border-b border-slate-700 last:border-0"
                >
                  <div>
                    <p className="text-white font-medium">{invoice.clientName}</p>
                    <p className="text-xs text-slate-400">{new Date(invoice.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-semibold">₦{invoice.total.toLocaleString()}</p>
                    <p className="text-xs text-green-400">VAT: ₦{invoice.vatAmount.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
