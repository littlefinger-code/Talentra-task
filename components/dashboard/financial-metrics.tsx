"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Invoice {
  id: string
  status: "paid" | "unpaid"
  amount: number
  vatAmount: number
  total: number
}

interface FinancialMetricsProps {
  invoices: Invoice[]
}

export function FinancialMetrics({ invoices }: FinancialMetricsProps) {
  const totalInvoices = invoices.length
  const paidInvoices = invoices.filter((inv) => inv.status === "paid")
  const unpaidInvoices = invoices.filter((inv) => inv.status === "unpaid")

  const paidAmount = paidInvoices.reduce((sum, inv) => sum + (inv.amount + inv.vatAmount), 0)
  const pendingAmount = unpaidInvoices.reduce((sum, inv) => sum + (inv.amount + inv.vatAmount), 0)
  const totalVAT = paidInvoices.reduce((sum, inv) => sum + inv.vatAmount, 0)

  const metricCards = [
    {
      label: "Total Invoices",
      value: totalInvoices.toString(),
      color: "bg-blue-600",
      bgLight: "bg-blue-50",
    },
    {
      label: "Total Paid",
      value: `₦${paidAmount.toLocaleString()}`,
      color: "bg-green-600",
      bgLight: "bg-green-50",
    },
    {
      label: "Pending Payments",
      value: `₦${pendingAmount.toLocaleString()}`,
      color: "bg-amber-600",
      bgLight: "bg-amber-50",
    },
    {
      label: "Total VAT Collected",
      value: `₦${totalVAT.toLocaleString()}`,
      color: "bg-purple-600",
      bgLight: "bg-purple-50",
    },
  ]

  const stats = [
    {
      label: "Paid Invoices",
      value: paidInvoices.length,
      percentage: totalInvoices > 0 ? Math.round((paidInvoices.length / totalInvoices) * 100) : 0,
      color: "bg-green-900",
    },
    {
      label: "Pending Invoices",
      value: unpaidInvoices.length,
      percentage: totalInvoices > 0 ? Math.round((unpaidInvoices.length / totalInvoices) * 100) : 0,
      color: "bg-amber-900",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((card) => (
          <Card key={card.label} className="bg-slate-800 border-slate-700">
            <CardContent className="pt-6">
              <div className={`${card.color} rounded-lg p-4 mb-4`}>
                <p className="text-white text-sm font-medium">{card.label}</p>
              </div>
              <p className="text-2xl font-bold text-white">{card.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Statistics Overview */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Invoice Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-3">
                <div className="flex justify-between items-end">
                  <p className="text-slate-300">{stat.label}</p>
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className={`${stat.color} h-2 rounded-full transition-all`}
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400">{stat.percentage}% of total</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="pt-6">
            <p className="text-slate-400 text-sm">Total Revenue</p>
            <p className="text-3xl font-bold text-green-400">₦{(paidAmount + pendingAmount).toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="pt-6">
            <p className="text-slate-400 text-sm">Average Invoice</p>
            <p className="text-3xl font-bold text-blue-400">
              ₦{totalInvoices > 0 ? Math.round((paidAmount + pendingAmount) / totalInvoices).toLocaleString() : 0}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="pt-6">
            <p className="text-slate-400 text-sm">Collection Rate</p>
            <p className="text-3xl font-bold text-purple-400">
              {totalInvoices > 0 ? Math.round((paidInvoices.length / totalInvoices) * 100) : 0}%
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
