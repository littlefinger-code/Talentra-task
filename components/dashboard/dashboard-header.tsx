"use client"

import { Button } from "@/components/ui/button"

interface DashboardHeaderProps {
  user: { email: string; id: string }
  onLogout: () => void
}

export function DashboardHeader({ user, onLogout }: DashboardHeaderProps) {
  return (
    <header className="border-b border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 md:gap-3 min-w-0">
          <div className="p-2 bg-blue-600 rounded-lg flex-shrink-0">
            <div className="w-5 h-5 md:w-6 md:h-6 text-white font-bold flex items-center justify-center text-sm md:text-base">
              📊
            </div>
          </div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-2xl font-bold text-white truncate">Finance Dashboard</h1>
            <p className="text-xs md:text-sm text-slate-400 truncate">{user.email}</p>
          </div>
        </div>

        <Button
          onClick={onLogout}
          variant="outline"
          className="border-slate-700 text-slate-300 hover:bg-slate-800 bg-transparent text-sm md:text-base flex-shrink-0"
        >
          Logout
        </Button>
      </div>
    </header>
  )
}
