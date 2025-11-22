"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"

export default function ShopReportForm({ onGenerate, loading }) {
  const [shops, setShops] = useState([])
  const [formData, setFormData] = useState({
    shopId: "",
    fromDate: "",
    toDate: "",
  })

  useEffect(() => {
    fetchShops()
  }, [])

  const fetchShops = async () => {
    try {
      const res = await api.get("/shops")
      setShops(res.data)
    } catch (err) {
      console.error("Error fetching shops:", err)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.shopId || !formData.fromDate || !formData.toDate) {
      alert("Please fill in all fields")
      return
    }
    onGenerate(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-700">Generate Report</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Select Shop *</label>
          <select
            name="shopId"
            value={formData.shopId}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          >
            <option value="">-- Select Shop --</option>
            {shops.map((shop) => (
              <option key={shop._id} value={shop._id}>
                {shop.name} - {shop.shopId}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">From Date *</label>
          <input
            type="date"
            name="fromDate"
            value={formData.fromDate}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">To Date *</label>
          <input
            type="date"
            name="toDate"
            value={formData.toDate}
            onChange={handleChange}
            required
            disabled={loading}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium disabled:bg-blue-400 transition"
      >
        {loading ? "Generating..." : "Generate Report"}
      </button>
    </form>
  )
}
