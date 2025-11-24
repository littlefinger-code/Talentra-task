"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface InvoiceFormProps {
  onSubmit: (data: {
    clientName: string
    clientEmail: string
    amount: number
    vatPercentage: number
    vatAmount: number
    total: number
    dueDate: string
    status: "paid" | "unpaid"
  }) => void
  editingId?: string | null
  initialData?: {
    clientName: string
    clientEmail: string
    amount: number
    vatPercentage: number
    dueDate: string
    status: "paid" | "unpaid"
  }
}

export function InvoiceForm({ onSubmit, editingId, initialData }: InvoiceFormProps) {
  const [clientName, setClientName] = useState(initialData?.clientName || "")
  const [clientEmail, setClientEmail] = useState(initialData?.clientEmail || "")
  const [amount, setAmount] = useState(initialData?.amount.toString() || "")
  const [vatPercentage, setVatPercentage] = useState(initialData?.vatPercentage.toString() || "7.5")
  const [dueDate, setDueDate] = useState(initialData?.dueDate || "")
  const [status, setStatus] = useState<"paid" | "unpaid">(initialData?.status || "unpaid")

  const vatAmount = amount ? (Number.parseFloat(amount) * Number.parseFloat(vatPercentage)) / 100 : 0
  const total = amount ? Number.parseFloat(amount) + vatAmount : 0

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!clientName || !clientEmail || !amount || !dueDate) {
      alert("Please fill in all fields")
      return
    }

    onSubmit({
      clientName,
      clientEmail,
      amount: Number.parseFloat(amount),
      vatPercentage: Number.parseFloat(vatPercentage),
      vatAmount,
      total,
      dueDate,
      status,
    })

    setClientName("")
    setClientEmail("")
    setAmount("")
    setVatPercentage("7.5")
    setDueDate("")
    setStatus("unpaid")
  }

  return (
    <Card className="bg-slate-800 border-slate-700 w-full">
      <CardHeader className="px-4 md:px-6 py-4 md:py-6">
        <CardTitle className="text-xl md:text-2xl text-white">
          {editingId ? "Edit Invoice" : "Create New Invoice"}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 md:px-6 pb-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            <div>
              <label className="block text-xs md:text-sm font-medium text-white mb-2">Client Name</label>
              <Input
                type="text"
                placeholder="John Doe"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-white mb-2">Client Email</label>
              <Input
                type="email"
                placeholder="john@example.com"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-white mb-2">Amount (₦)</label>
              <Input
                type="number"
                placeholder="50000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-white mb-2">VAT (%)</label>
              <Input
                type="number"
                placeholder="7.5"
                value={vatPercentage}
                onChange={(e) => setVatPercentage(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-white mb-2">Due Date</label>
              <Input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm font-medium text-white mb-2">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as "paid" | "unpaid")}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 text-sm"
              >
                <option value="unpaid">Unpaid</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>

          {/* VAT & Total Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-slate-700 rounded-lg">
            <div>
              <p className="text-xs md:text-sm text-slate-400">VAT Amount</p>
              <p className="text-lg md:text-xl font-bold text-white">₦{vatAmount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs md:text-sm text-slate-400">Subtotal</p>
              <p className="text-lg md:text-xl font-bold text-white">
                ₦{Number.parseFloat(amount || 0).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs md:text-sm text-slate-400">Total</p>
              <p className="text-lg md:text-xl font-bold text-blue-400">₦{total.toLocaleString()}</p>
            </div>
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 md:py-3">
            {editingId ? "Update Invoice" : "Create Invoice"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
