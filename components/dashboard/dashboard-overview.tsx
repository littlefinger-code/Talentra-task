"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  HiChevronDown,
  HiDotsHorizontal,
  HiOutlineBell,
  HiOutlineSearch,
} from "react-icons/hi";

interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  total: number;
  dueDate: string;
  status: "paid" | "unpaid";
}

interface DashboardOverviewProps {
  invoices: Invoice[];
  user: any;
}

export function DashboardOverview({ invoices, user }: DashboardOverviewProps) {
  const totalInvoices = invoices.length;
  const amountPaid = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.total, 0);
  const pending = invoices
    .filter((inv) => inv.status === "unpaid")
    .reduce((sum, inv) => sum + inv.total, 0);

  // Fake chart timeline to replicate screenshot visual
  const chartData = [
    { date: "Apr 14", income: 6000, expenses: 7500 },
    { date: "Apr 15", income: 7200, expenses: 6900 },
    { date: "Apr 16", income: 6500, expenses: 6000 },
    { date: "Apr 17", income: 5500, expenses: 8200 },
    { date: "Apr 18", income: 4800, expenses: 7000 },
    { date: "Apr 19", income: 5300, expenses: 6900 },
    { date: "Apr 20", income: 6400, expenses: 7200 },
  ];

  const recentInvoices = invoices.slice(-3).reverse();

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

        <div className="flex items-center gap-6">
          {/* SEARCH INPUT WITH ICON */}
          <div className="relative hidden md:block">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search"
              className="pl-10 pr-4 py-2 w-52 rounded-lg border border-gray-300 bg-white text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* NOTIFICATION BELL */}
          <button className="relative p-2 rounded-full hover:bg-gray-100">
            <HiOutlineBell className="text-gray-600 text-xl" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* PROFILE SECTION LIKE THE UI */}
          <div className="flex items-center gap-3 cursor-pointer px-3 py-2 hover:bg-gray-100 rounded-xl transition">
            {/* Profile Image */}
            <img
              src="/profile.jpg" // Replace with actual user image
              alt="profile"
              className="w-10 h-10 rounded-full object-cover"
            />

            {/* Name + Email */}
            <div className="hidden sm:block leading-tight">
              <p className="text-sm font-semibold text-gray-900">
                Mahfuzul Nabil
              </p>
              <p className="text-xs text-gray-500">admin@example.com</p>
            </div>

            {/* Dropdown Arrow */}
            <HiChevronDown className="text-gray-600 text-lg" />
          </div>
        </div>
      </div>

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-[#1F2937] text-white rounded-xl shadow-sm">
          <CardHeader>
            <CardTitle>Total Invoice</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">${amountPaid + pending}</p>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-xl shadow-sm border">
          <CardHeader>
            <CardTitle className="text-gray-600">Amount Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">${amountPaid}</p>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-xl shadow-sm border">
          <CardHeader>
            <CardTitle className="text-gray-600">Pending Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">${pending}</p>
          </CardContent>
        </Card>
      </div>

      {/* WORKING CAPITAL CHART */}
      <Card className="p-6 rounded-xl shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">Working Capital</h2>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="income"
                stroke="#22c55e"
                strokeWidth={3}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#eab308"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* RECENT INVOICES TABLE */}
      <Card className="rounded-xl shadow-sm border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            Recent Invoice
          </CardTitle>
        </CardHeader>

        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Name/Client
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Date
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Amount
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Status
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {recentInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  {/* NAME + CLIENT ICON */}
                  <td className="py-3 px-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold">
                      {invoice.clientName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">
                        {invoice.clientName}
                      </p>
                      <p className="text-xs text-gray-500">Inv: {invoice.id}</p>
                    </div>
                  </td>

                  {/* DATE */}
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(invoice.dueDate).toLocaleDateString("en-US", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                  {/* AMOUNT */}
                  <td className="py-3 px-4 font-semibold text-gray-900">
                    ${invoice.total.toFixed(2)}
                  </td>

                  {/* STATUS */}
                  <td className="py-3 px-4">
                    <Badge
                      className={
                        invoice.status === "paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }
                    >
                      {invoice.status === "paid" ? "Paid" : "Pending"}
                    </Badge>
                  </td>

                  {/* ACTION (THREE DOTS) */}
                  <td className="py-3 px-4 text-right">
                    <button className="p-2 hover:bg-gray-200 rounded-full">
                      <HiDotsHorizontal className="text-gray-600 text-xl" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {recentInvoices.length === 0 && (
            <p className="text-center text-gray-500 py-6">No invoices yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
