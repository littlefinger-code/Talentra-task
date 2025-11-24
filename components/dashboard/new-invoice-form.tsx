"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface InvoiceItem {
  item: string
  orderType: string
  rate: number | string
  amount: number | string
}

interface ClientDetails {
  name: string
  email: string
  company: string
  address: string
}

interface NewInvoiceFormProps {
  onSave: (invoice: any) => void
  onCancel: () => void
  editingInvoice?: any
}

export function NewInvoiceForm({ onSave, onCancel, editingInvoice }: NewInvoiceFormProps) {
  const [items, setItems] = useState<InvoiceItem[]>(
    editingInvoice?.items?.map((item: any) => ({
      item: item.item || "",
      orderType: item.orderType || "",
      rate: Number(item.rate) || 0,
      amount: Number(item.amount) || 0,
    })) || [],
  )
  const [invoiceDate, setInvoiceDate] = useState(editingInvoice?.invoiceDate || new Date().toISOString().split("T")[0])
  const [dueDate, setDueDate] = useState(
    editingInvoice?.dueDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  )

  const [clientDetails, setClientDetails] = useState<ClientDetails>(
    editingInvoice
      ? {
          name: editingInvoice.clientName || "",
          email: editingInvoice.clientEmail || "",
          company: editingInvoice.company || "",
          address: editingInvoice.address || "",
        }
      : {
          name: "",
          email: "",
          company: "",
          address: "",
        },
  )

  const [showPreview, setShowPreview] = useState(false)

  const subtotal = items.reduce((sum, item) => sum + Number(item.amount), 0)
  const discount = 0
  const tax = 0
  const total = subtotal + tax - discount

  const handleAddItem = () => {
    setItems([...items, { item: "", orderType: "", rate: 0, amount: 0 }])
  }

  const handleItemChange = (index: number, field: string, value: any) => {
    const newItems = [...items]
    newItems[index] = { ...newItems[index], [field]: value }
    if (field === "rate") {
      const rateValue = Number(value) || 0
      newItems[index].rate = rateValue
      newItems[index].amount = rateValue
    }
    setItems(newItems)
  }

  const handleClientDetailChange = (field: string, value: string) => {
    setClientDetails({ ...clientDetails, [field]: value })
  }

  const handleSave = () => {
    if (items.length === 0) {
      alert("Please add at least one item to the invoice")
      return
    }
    if (!clientDetails.name || !clientDetails.email) {
      alert("Please enter client name and email")
      return
    }
    const invoiceData = {
      invoiceNumber: editingInvoice?.invoiceNumber || "MGL" + Date.now().toString().slice(-6),
      items,
      subtotal,
      discount,
      tax,
      total,
      invoiceDate,
      dueDate,
      clientName: clientDetails.name,
      clientEmail: clientDetails.email,
      company: clientDetails.company,
      address: clientDetails.address,
    }
    onSave(invoiceData)
  }

  return (
    <div className="space-y-6">
      {/* Header with Invoice Number */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          {editingInvoice ? "Edit Invoice" : "New Invoices"}: {editingInvoice?.invoiceNumber || "MGL524874"}
        </h1>
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-gray-600">🔍</button>
          <button className="text-gray-400 hover:text-gray-600">🔔</button>
          <button className="flex items-center gap-2 text-gray-700">
            👤 <span className="text-sm">Mahfuzul Nabil</span>
          </button>
        </div>
      </div>

      {/* Company Info Card - Dark Background */}
      <div className="bg-slate-900 text-white p-6 rounded-lg flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold mb-1">Maglo</h2>
          <p className="text-sm text-gray-300 mb-2">sales@maglo.com</p>
          <p className="text-xs text-gray-400">1333 Grey Fox Farm Road</p>
          <p className="text-xs text-gray-400">Houston, TX 77060</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Bloomfield Hills, Michigan (MI), 48301</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Section - Invoice Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Invoice Number and Dates */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Invoice Number</h3>
              <p className="text-sm text-gray-600 mb-1">{editingInvoice?.invoiceNumber || "MAG 2541420"}</p>
              <p className="text-xs text-gray-500 mb-1">
                Issued Date:{" "}
                {new Date(invoiceDate).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" })}
              </p>
              <p className="text-xs text-gray-500">
                Due Date:{" "}
                {new Date(dueDate).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" })}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Billed to</h3>
              <p className="text-sm text-gray-600 mb-1">{clientDetails.company || "Company Name"}</p>
              <p className="text-xs text-gray-500">{clientDetails.email || "email@example.com"}</p>
            </div>
          </div>

          {/* Item Details Table */}
          <Card className="bg-white border-gray-200">
            <CardContent className="pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Item Details</h3>
              <p className="text-xs text-gray-500 mb-4">Details item with more info</p>

              {items && items.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-2 font-semibold text-gray-700">ITEM</th>
                        <th className="text-left py-3 px-2 font-semibold text-gray-700">ORDER/TYPE</th>
                        <th className="text-left py-3 px-2 font-semibold text-gray-700">RATE</th>
                        <th className="text-left py-3 px-2 font-semibold text-gray-700">AMOUNT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, index) => (
                        <tr key={index} className="border-b border-gray-200">
                          <td className="py-3 px-2">
                            <Input
                              value={item.item}
                              onChange={(e) => handleItemChange(index, "item", e.target.value)}
                              placeholder="Item name"
                              className="bg-gray-50 border-gray-300 text-xs"
                            />
                          </td>
                          <td className="py-3 px-2">
                            <Input
                              value={item.orderType}
                              onChange={(e) => handleItemChange(index, "orderType", e.target.value)}
                              placeholder="Type"
                              className="bg-gray-50 border-gray-300 text-xs"
                            />
                          </td>
                          <td className="py-3 px-2">
                            <Input
                              type="number"
                              value={item.rate}
                              onChange={(e) => handleItemChange(index, "rate", e.target.value)}
                              placeholder="0"
                              className="bg-gray-50 border-gray-300 text-xs"
                            />
                          </td>
                          <td className="py-3 px-2 font-semibold text-gray-900">${Number(item.amount).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-gray-500 py-4">No items added yet. Click "Add Item" to get started.</p>
              )}

              <button onClick={handleAddItem} className="text-lime-400 text-sm font-semibold mt-4 hover:text-lime-500">
                + Add Item
              </button>
            </CardContent>
          </Card>

          {/* Subtotal, Discount, Tax Table */}
          <Card className="bg-white border-gray-200">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Discount</span>
                  <button className="text-lime-400 text-sm font-semibold hover:text-lime-500">Add</button>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Tax</span>
                  <button className="text-lime-400 text-sm font-semibold hover:text-lime-500">Add</button>
                </div>
                <div className="flex justify-between items-center pt-3">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Section - Client Details and Basic Info */}
        <div className="space-y-6">
          {/* Client Details Card - Editable */}
          <Card className="bg-white border-gray-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Client Details</h3>
                <button className="text-gray-400 hover:text-gray-600">⋯</button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-600 block mb-1">Client Name</label>
                  <Input
                    type="text"
                    value={clientDetails.name}
                    onChange={(e) => handleClientDetailChange("name", e.target.value)}
                    placeholder="Enter client name"
                    className="bg-gray-50 border-gray-300 text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 block mb-1">Email</label>
                  <Input
                    type="email"
                    value={clientDetails.email}
                    onChange={(e) => handleClientDetailChange("email", e.target.value)}
                    placeholder="Enter email"
                    className="bg-gray-50 border-gray-300 text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 block mb-1">Company</label>
                  <Input
                    type="text"
                    value={clientDetails.company}
                    onChange={(e) => handleClientDetailChange("company", e.target.value)}
                    placeholder="Enter company name"
                    className="bg-gray-50 border-gray-300 text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-600 block mb-1">Address</label>
                  <Input
                    type="text"
                    value={clientDetails.address}
                    onChange={(e) => handleClientDetailChange("address", e.target.value)}
                    placeholder="Enter address"
                    className="bg-gray-50 border-gray-300 text-sm"
                  />
                </div>
              </div>

              <button className="w-full mt-4 text-lime-400 text-sm font-semibold hover:text-lime-500">
                + Add Customer
              </button>
            </CardContent>
          </Card>

          {/* Basic Info Card */}
          <Card className="bg-white border-gray-200">
            <CardContent className="pt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Basic Info</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-600 block mb-2">Invoice Date</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      value={invoiceDate}
                      onChange={(e) => setInvoiceDate(e.target.value)}
                      className="flex-1 text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2"
                    />
                    <button className="text-gray-400 hover:text-gray-600">📅</button>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-600 block mb-2">Due Date</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="flex-1 text-sm bg-gray-50 border border-gray-300 rounded px-3 py-2"
                    />
                    <button className="text-gray-400 hover:text-gray-600">📅</button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-2">
                <button
                  onClick={handleSave}
                  className="w-full bg-lime-400 text-slate-900 py-2 rounded-lg font-semibold hover:bg-lime-500 transition-colors"
                >
                  {editingInvoice ? "Update Invoice" : "Send Invoice"}
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowPreview(true)}
                    className="flex-1 flex items-center justify-center gap-2 text-blue-600 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-sm font-medium"
                  >
                    👁️ Preview
                  </button>
                  <button
                    onClick={onCancel}
                    className="flex-1 flex items-center justify-center gap-2 text-blue-600 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-sm font-medium"
                  >
                    ⬇️ Download
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-screen overflow-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Invoice Preview</h2>
              <button onClick={() => setShowPreview(false)} className="text-gray-400 hover:text-gray-600 text-2xl">
                ✕
              </button>
            </div>

            {/* Preview Content */}
            <div className="space-y-6">
              <div className="bg-slate-900 text-white p-6 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Maglo</h3>
                <p className="text-sm text-gray-300">sales@maglo.com</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Invoice Number</p>
                  <p className="font-semibold text-gray-900">{editingInvoice?.invoiceNumber || "MAG 2541420"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Bill To</p>
                  <p className="font-semibold text-gray-900">{clientDetails.name}</p>
                  <p className="text-xs text-gray-500">{clientDetails.address}</p>
                </div>
              </div>

              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 font-semibold">Item</th>
                    <th className="text-left py-2 font-semibold">Quantity</th>
                    <th className="text-right py-2 font-semibold">Rate</th>
                    <th className="text-right py-2 font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2">{item.item}</td>
                      <td className="py-2">{item.orderType}</td>
                      <td className="text-right py-2">${Number(item.rate).toFixed(2)}</td>
                      <td className="text-right py-2">${Number(item.amount).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="space-y-2 border-t border-gray-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Discount:</span>
                  <span className="font-semibold">${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax:</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
                  <span className="font-bold">Total:</span>
                  <span className="font-bold text-lg">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
