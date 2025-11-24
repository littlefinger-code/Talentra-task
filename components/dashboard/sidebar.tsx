"use client";
import logo from "@/public/Exclude.png";
import Image from "next/image";

interface SidebarProps {
  user: { email: string; id: string };
  onLogout: () => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Sidebar({
  user,
  onLogout,
  currentPage,
  onPageChange,
}: SidebarProps) {
  const menuItems = [
    { label: "Dashboard", icon: "📊", id: "dashboard" },
    { label: "Transactions", icon: "💳", id: "transactions" },
    { label: "Invoices", icon: "📄", id: "invoices" },
    { label: "My Wallets", icon: "💰", id: "wallets" },
    { label: "Settings", icon: "⚙️", id: "settings" },
    { label: "Help", icon: "❓", id: "help" },
  ];

  return (
    <aside className="w-64 bg-gray-100 border-r border-slate-700 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 flex">
        <Image src={logo} alt="" />
        <h1 className="text-2xl font-bold text-slate-900">Maglo.</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
              currentPage === item.id
                ? "bg-lime-400 text-white-600"
                : "text-slate-300 hover:text-white-600 hover:bg-slate-700"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className=" text-[#929EAE]">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4 ">
        <button
          onClick={onLogout}
          className="w-full px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition-colors text-sm font-medium"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
