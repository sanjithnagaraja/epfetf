"use client"

import { useState } from "react"
import api from "../utils/api"
import ShopReportForm from "../components/ShopReportForm"
import EPFReportView from "../components/EPFReportView"
import ETFReportView from "../components/ETFReportView"

export default function Reports() {
  const [reportType, setReportType] = useState("epf")
  const [reportData, setReportData] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerateReport = async (params) => {
    setLoading(true)
    try {
      const endpoint = reportType === "epf" ? "/reports/shop-epf" : "/reports/shop-etf"
      const res = await api.get(endpoint, { params })
      console.log(res.data);
      
      setReportData(res.data)
    } catch (err) {
      alert("Error generating report: " + (err.response?.data?.message || err.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Reports</h1>

      <div className="mb-6">
        <div className="flex gap-4">
          <button
            onClick={() => {
              setReportType("epf")
              setReportData(null)
            }}
            className={`px-6 py-3 rounded-lg font-medium transition ${
              reportType === "epf" ? "bg-blue-600 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            EPF Report
          </button>
          <button
            onClick={() => {
              setReportType("etf")
              setReportData(null)
            }}
            className={`px-6 py-3 rounded-lg font-medium transition ${
              reportType === "etf" ? "bg-green-600 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            ETF Report
          </button>
        </div>
      </div>

      <ShopReportForm onGenerate={handleGenerateReport} loading={loading} />

      {loading && <div className="text-center py-8 text-slate-600">Generating report...</div>}
      {reportData && reportType === "epf" && <EPFReportView data={reportData} />}
      {reportData && reportType === "etf" && <ETFReportView data={reportData} />}
    </div>
  )
}
