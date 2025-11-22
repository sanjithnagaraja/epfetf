"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalShops: 0,
    totalEmployees: 0,
    totalEPFRates: 0,
    totalETFRates: 0,
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [shops, employees, epfRates, etfRates] = await Promise.all([
          api.get("/shops"),
          api.get("/employees"),
          api.get("/epf-rates"),
          api.get("/etf-rates"),
        ])
        setStats({
          totalShops: shops.data.length,
          totalEmployees: employees.data.length,
          totalEPFRates: epfRates.data.length,
          totalETFRates: etfRates.data.length,
        })
      } catch (err) {
        console.error("Error fetching stats:", err)
      }
    }
    fetchStats()
  }, [])

  const StatCard = ({ title, value, icon }) => (
    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-3xl font-bold text-slate-800 mt-2">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  )

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-slate-800">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Shops" value={stats.totalShops} icon="🏪" />
        <StatCard title="Total Employees" value={stats.totalEmployees} icon="👥" />
        <StatCard title="EPF Rates" value={stats.totalEPFRates} icon="📈" />
        <StatCard title="ETF Rates" value={stats.totalETFRates} icon="📉" />
      </div>
    </div>
  )
}
