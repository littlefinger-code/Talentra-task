"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"

interface TopHeaderProps {
  user: { email: string; id: string }
  onLogout: () => void
}

export function TopHeader({ user, onLogout }: TopHeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false)

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <Input
          type="text"
          placeholder="Search..."
          className="bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
        />
      </div>

      {/* Right Side Controls */}
      <div className="flex items-center gap-6 ml-auto">
        {/* Alarm/Bell Icon */}
        <button className="text-gray-600 hover:text-gray-900 text-xl">🔔</button>

        {/* User Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
              {user.email[0].toUpperCase()}
            </span>
            <span className="text-sm font-medium text-gray-900">{user.email.split("@")[0]}</span>
            <span className="text-gray-600">▼</span>
          </button>

          {/* Dropdown Menu */}
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
              <div className="p-3 border-b border-gray-200">
                <p className="text-xs text-gray-600">Signed in as</p>
                <p className="text-sm font-medium text-gray-900">{user.email}</p>
              </div>
              <button
                onClick={() => {
                  setShowDropdown(false)
                  onLogout()
                }}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-b-lg"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
