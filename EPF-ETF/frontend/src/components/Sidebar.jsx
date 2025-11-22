import { Link, useLocation } from "react-router-dom"

export default function Sidebar() {
  const location = useLocation()

  const menuItems = [
    { label: "Dashboard", path: "/", icon: "📊" },
    { label: "Shops", path: "/shops", icon: "🏪" },
    { label: "Employees", path: "/employees", icon: "👥" },
    { label: "EPF Rates", path: "/epf-rates", icon: "📈" },
    { label: "ETF Rates", path: "/etf-rates", icon: "📉" },
    { label: "Reports", path: "/reports", icon: "📋" },
  ]

  return (
    <div className="w-64 bg-gradient-to-b from-slate-800 to-slate-900 text-white p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">EPF & ETF</h1>
        <p className="text-sm text-slate-400">Tracking System</p>
      </div>
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-3 rounded-lg transition-all ${
              location.pathname === item.path ? "bg-blue-600 font-semibold" : "hover:bg-slate-700"
            }`}
          >
            <span className="mr-2">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
