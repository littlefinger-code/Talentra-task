"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Invoice {
  id: string
  clientName: string
  clientEmail: string
  amount: number
  vatAmount: number
  total: number
  dueDate: string
  status: "paid" | "unpaid"
  createdAt: string
}

interface InvoiceTableProps {
  invoices: Invoice[]
  onEdit: (invoiceId: string) => void
  onUpdateStatus: (invoiceId: string, status: "paid" | "unpaid") => void
  onDelete: (invoiceId: string) => void
}

export function InvoiceTable({ invoices, onEdit, onUpdateStatus, onDelete }: InvoiceTableProps) {
  if (invoices.length === 0) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="pt-6 text-center">
          <p className="text-slate-400">No invoices found</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-slate-800 border-slate-700 overflow-hidden">
      <CardHeader className="px-4 md:px-6">
        <CardTitle className="text-xl md:text-2xl text-white">Invoices</CardTitle>
      </CardHeader>
      <CardContent className="px-0 md:px-6">
        <div className="overflow-x-auto">
          <table className="w-full text-xs md:text-sm text-left">
            <thead className="text-xs uppercase bg-slate-700 text-slate-300 sticky top-0">
              <tr>
                <th className="px-3 md:px-6 py-3">Client Name</th>
                <th className="px-3 md:px-6 py-3">Amount</th>
                <th className="px-3 md:px-6 py-3">VAT</th>
                <th className="px-3 md:px-6 py-3">Total</th>
                <th className="px-3 md:px-6 py-3">Due Date</th>
                <th className="px-3 md:px-6 py-3">Status</th>
                <th className="px-3 md:px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="bg-slate-800 hover:bg-slate-750 transition-colors">
                  <td className="px-3 md:px-6 py-4 font-medium text-white truncate">{invoice.clientName}</td>
                  <td className="px-3 md:px-6 py-4 text-slate-300">₦{invoice.amount.toLocaleString()}</td>
                  <td className="px-3 md:px-6 py-4 text-slate-300">₦{invoice.vatAmount.toLocaleString()}</td>
                  <td className="px-3 md:px-6 py-4 text-white font-semibold">₦{invoice.total.toLocaleString()}</td>
                  <td className="px-3 md:px-6 py-4 text-slate-300">{new Date(invoice.dueDate).toLocaleDateString()}</td>
                  <td className="px-3 md:px-6 py-4">
                    <button
                      onClick={() => onUpdateStatus(invoice.id, invoice.status === "paid" ? "unpaid" : "paid")}
                      className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        invoice.status === "paid"
                          ? "bg-green-900 text-green-200 hover:bg-green-800"
                          : "bg-amber-900 text-amber-200 hover:bg-amber-800"
                      }`}
                    >
                      {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </button>
                  </td>
                  <td className="px-3 md:px-6 py-4 flex gap-1 md:gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(invoice.id)}
                      className="text-blue-400 hover:bg-blue-950 hover:text-blue-300 text-xs md:text-sm px-2"
                    >
                      ✏️
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(invoice.id)}
                      className="text-red-400 hover:bg-red-950 hover:text-red-300 text-xs md:text-sm px-2"
                    >
                      🗑️
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
