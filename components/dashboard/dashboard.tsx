"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "./sidebar"
import { DashboardOverview } from "./dashboard-overview"
import { InvoicesPage } from "./invoices-page"
import { NewInvoiceForm } from "./new-invoice-form"
import { useToast } from "@/hooks/use-toast"

interface User {
  email: string
  id: string
}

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
  items?: any[]
  invoiceDate?: string
  company?: string
  address?: string
  invoiceNumber?: string
}

interface DashboardProps {
  user: User
  onLogout: () => void
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const { toast } = useToast()

  // Load invoices from localStorage
  useEffect(() => {
    const storedInvoices = localStorage.getItem(`invoices_${user.id}`)
    if (storedInvoices) {
      setInvoices(JSON.parse(storedInvoices))
    }
  }, [user.id])

  // Save invoices to localStorage
  const saveInvoices = (newInvoices: Invoice[]) => {
    setInvoices(newInvoices)
    localStorage.setItem(`invoices_${user.id}`, JSON.stringify(newInvoices))
  }

  const handleCreateInvoice = (invoiceData: any) => {
    if (editingId) {
      const updated = invoices.map((inv) =>
        inv.id === editingId
          ? {
              ...inv,
              clientName: invoiceData.clientName,
              clientEmail: invoiceData.clientEmail,
              amount: invoiceData.subtotal,
              total: invoiceData.total,
              dueDate: invoiceData.dueDate,
              items: invoiceData.items,
              invoiceDate: invoiceData.invoiceDate,
              company: invoiceData.company,
              address: invoiceData.address,
              invoiceNumber: invoiceData.invoiceNumber,
            }
          : inv,
      )
      saveInvoices(updated)
      setEditingId(null)
      setShowForm(false)
      toast({
        title: "Success",
        description: "Invoice updated successfully!",
      })
    } else {
      const newInvoice: Invoice = {
        id: Math.random().toString(36).substr(2, 9),
        clientName: invoiceData.clientName,
        clientEmail: invoiceData.clientEmail,
        amount: invoiceData.subtotal,
        vatPercentage: 10,
        vatAmount: invoiceData.tax,
        total: invoiceData.total,
        dueDate: invoiceData.dueDate,
        status: "unpaid",
        createdAt: new Date().toISOString(),
        items: invoiceData.items,
        invoiceDate: invoiceData.invoiceDate,
        company: invoiceData.company,
        address: invoiceData.address,
        invoiceNumber: invoiceData.invoiceNumber,
      }
      saveInvoices([...invoices, newInvoice])
      setShowForm(false)
      toast({
        title: "Success",
        description: "Invoice created successfully!",
      })
    }
  }

  const handleEditInvoice = (invoiceId: string) => {
    setEditingId(invoiceId)
    setShowForm(true)
    setCurrentPage("dashboard")
  }

  const handleDeleteInvoice = (invoiceId: string) => {
    const updated = invoices.filter((inv) => inv.id !== invoiceId)
    saveInvoices(updated)
    toast({
      title: "Success",
      description: "Invoice deleted successfully!",
    })
  }

  const handleUpdateStatus = (invoiceId: string, status: "paid" | "unpaid") => {
    const updated = invoices.map((inv) => (inv.id === invoiceId ? { ...inv, status } : inv))
    saveInvoices(updated)
    toast({
      title: "Success",
      description: `Invoice marked as ${status}`,
    })
  }

  const handlePageChange = (page: string) => {
    setCurrentPage(page)
    setShowForm(false)
    setEditingId(null)
  }

  const handleCreateNew = () => {
    setEditingId(null)
    setShowForm(true)
  }

  const handleCancelEdit = () => {
    setShowForm(false)
    setEditingId(null)
  }

  const editingInvoice = editingId ? invoices.find((inv) => inv.id === editingId) : null

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar user={user} onLogout={onLogout} currentPage={currentPage} onPageChange={handlePageChange} />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-6 lg:p-8">
            {/* Dashboard Overview Page */}
            {currentPage === "dashboard" && !showForm && (
              <DashboardOverview invoices={invoices} user={user} onLogout={onLogout} />
            )}

            {/* New Invoice Form - pass editingInvoice prop */}
            {showForm && (
              <NewInvoiceForm
                onSave={handleCreateInvoice}
                onCancel={() => setShowForm(false)}
                editingInvoice={editingInvoice}
              />
            )}

            {/* Invoices Page */}
            {currentPage === "invoices" && !showForm && (
              <InvoicesPage
                invoices={invoices}
                onEdit={handleEditInvoice}
                onDelete={handleDeleteInvoice}
                onUpdateStatus={handleUpdateStatus}
                onCreateNew={handleCreateNew}
              />
            )}

            {/* Other Pages (Placeholder) */}
            {currentPage === "transactions" && !showForm && (
              <div className="text-gray-400 text-center py-12">
                <p className="text-lg">Transactions page coming soon</p>
              </div>
            )}
            {currentPage === "wallets" && !showForm && (
              <div className="text-gray-400 text-center py-12">
                <p className="text-lg">My Wallets page coming soon</p>
              </div>
            )}
            {currentPage === "settings" && !showForm && (
              <div className="text-gray-400 text-center py-12">
                <p className="text-lg">Settings page coming soon</p>
              </div>
            )}
            {currentPage === "help" && !showForm && (
              <div className="text-gray-400 text-center py-12">
                <p className="text-lg">Help & Support page coming soon</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
