"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { HiPlus, HiFilter, HiDotsHorizontal, HiOutlineSearch } from "react-icons/hi"

interface Invoice {
  id: string
  clientName: string
  clientEmail: string
  amount: number
  vatPercentage: number
  vatAmount: number
  total: number
  dueDate: string
  status: "paid" | "unpaid"
  createdAt: string
}

interface InvoicesPageProps {
  invoices: Invoice[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onUpdateStatus: (id: string, status: "paid" | "unpaid") => void
  onCreateNew: () => void
}

export function InvoicesPage({
  invoices,
  onEdit,
  onDelete,
  onUpdateStatus,
  onCreateNew,
}: InvoicesPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "paid" | "unpaid">("all")
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)

  const filteredInvoices =
    filterStatus === "all" ? invoices : invoices.filter((inv) => inv.status === filterStatus)

  const searchedInvoices = filteredInvoices.filter(
    (inv) =>
      (inv.clientName?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
      (inv.clientEmail?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
      (inv.id?.toLowerCase() || "").includes(searchQuery.toLowerCase()),
  )

  const toggleMenu = (id: string) => {
    setOpenMenuId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="space-y-6">
      {/* Header (small image next to title to match uploaded UI) */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* local uploaded image used as small brand/icon (path provided by upload) */}
          <img
            src="/mnt/data/955d387b-49bd-408b-a17e-97fddab5b41c.png"
            alt="brand"
            className="w-10 h-10 rounded-md object-cover shadow-sm"
          />
          <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Search - compact */}
          <div className="relative hidden sm:block">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search invoices"
              className="pl-10 pr-3 py-2 w-64 rounded-lg border bg-gray-50"
            />
          </div>

          {/* Filters button with icon (gray) */}
          <button
            type="button"
            className="hidden md:flex items-center gap-2 px-3 py-2 rounded-md bg-gray-100 text-sm text-gray-700"
            onClick={() => {
              /* optional: open filters panel */
            }}
          >
            <HiFilter className="text-base" />
            Filters
          </button>

          {/* Create Invoice - green */}
          <Button
            onClick={onCreateNew}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg"
          >
            <HiPlus className="text-lg" />
            Create Invoice
          </Button>
        </div>
      </div>

      {/* Controls row for mobile / secondary area */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
        {/* small search for mobile */}
        <div className="block md:hidden">
          <div className="relative">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search invoices"
              className="pl-10 pr-3 py-2 w-full rounded-lg border bg-gray-50"
            />
          </div>
        </div>

        {/* filter tabs */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterStatus("all")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium ${
              filterStatus === "all"
                ? "bg-emerald-500 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilterStatus("paid")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium ${
              filterStatus === "paid"
                ? "bg-emerald-500 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            Paid
          </button>

          <button
            onClick={() => setFilterStatus("unpaid")}
            className={`px-4 py-1.5 rounded-md text-sm font-medium ${
              filterStatus === "unpaid"
                ? "bg-emerald-500 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            Unpaid
          </button>
        </div>
      </div>

      {/* Invoices Table */}
      <Card className="bg-white shadow-sm rounded-xl overflow-hidden">
        <CardContent className="pt-6 px-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 text-xs uppercase tracking-wide">
                  <th className="py-3 px-6">Name / Client</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6">Orders / Type</th>
                  <th className="py-3 px-6">Amount</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {searchedInvoices.map((invoice) => {
                  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                    invoice.id,
                  )}&backgroundType=transparent`
                  const formattedDate = new Date(invoice.dueDate).toLocaleString(undefined, {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })

                  return (
                    <tr key={invoice.id} className="hover:bg-gray-50">
                      {/* NAME / CLIENT */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <img
                            src={avatarUrl}
                            alt={invoice.clientName}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div className="leading-tight">
                            <div className="font-medium text-gray-800">{invoice.clientName}</div>
                            <div className="text-xs text-gray-400">Inv: {invoice.id.toUpperCase().slice(0, 8)}</div>
                          </div>
                        </div>
                      </td>

                      {/* DATE */}
                      <td className="py-4 px-6 text-gray-600">{formattedDate}</td>

                      {/* ORDERS / TYPE */}
                      <td className="py-4 px-6 text-gray-700">20</td>

                      {/* AMOUNT */}
                      <td className="py-4 px-6 font-semibold text-gray-900">${invoice.total.toFixed(2)}</td>

                      {/* STATUS */}
                      <td className="py-4 px-6">
                        <button
                          onClick={() =>
                            onUpdateStatus(invoice.id, invoice.status === "paid" ? "unpaid" : "paid")
                          }
                        >
                          <Badge
                            className={`px-3 py-1 rounded-full text-xs ${
                              invoice.status === "paid"
                                ? "bg-green-100 text-green-700"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {invoice.status === "paid" ? "Paid" : "Pending"}
                          </Badge>
                        </button>
                      </td>

                      {/* ACTION */}
                      <td className="py-4 px-6 text-right relative">
                        <button
                          onClick={() => toggleMenu(invoice.id)}
                          className="p-2 rounded-full hover:bg-gray-100"
                          aria-expanded={openMenuId === invoice.id}
                        >
                          <HiDotsHorizontal className="text-gray-600 text-lg" />
                        </button>

                        {/* simple dropdown menu */}
                        {openMenuId === invoice.id && (
                          <div className="absolute right-6 top-12 w-40 bg-white rounded-md shadow-lg border">
                            <button
                              onClick={() => {
                                toggleMenu(invoice.id)
                                onEdit(invoice.id)
                              }}
                              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                            >
                              View / Edit
                            </button>
                            <button
                              onClick={() => {
                                toggleMenu(invoice.id)
                                onUpdateStatus(invoice.id, invoice.status === "paid" ? "unpaid" : "paid")
                              }}
                              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                            >
                              Toggle Status
                            </button>
                            <button
                              onClick={() => {
                                toggleMenu(invoice.id)
                                onDelete(invoice.id)
                              }}
                              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            {searchedInvoices.length === 0 && (
              <p className="text-center py-8 text-gray-500">No invoices found.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
