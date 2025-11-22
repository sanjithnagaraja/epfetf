"use client"

import { useState, useEffect } from "react"

export default function EPFRateForm({ rate, onSave }) {
  const [formData, setFormData] = useState({
    fromDate: "",
    toDate: "",
    employeeContribution: "",
    employerContribution: "",
    description: "",
  })
  const [error, setError] = useState("")

  useEffect(() => {
    if (rate) {
      setFormData({
        fromDate: rate.fromDate ? new Date(rate.fromDate).toISOString().split("T")[0] : "",
        toDate: rate.toDate ? new Date(rate.toDate).toISOString().split("T")[0] : "",
        employeeContribution: rate.employeeContribution || "",
        employerContribution: rate.employerContribution || "",
        description: rate.description || "",
      })
    }
  }, [rate])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError("")
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (!formData.fromDate) {
      setError("From Date is required")
      return
    }

    if (!formData.employeeContribution || !formData.employerContribution) {
      setError("Employee and Employer contributions are required")
      return
    }

    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 space-y-6">
      <h3 className="text-lg font-semibold text-slate-700">EPF Contribution Rates</h3>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">Define EPF contribution rates with effective date ranges</p>
      </div>

      {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">From Date *</label>
          <input
            type="date"
            name="fromDate"
            value={formData.fromDate}
            onChange={handleChange}
            required
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-slate-500 mt-1">Start date for this rate</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">To Date (Optional)</label>
          <input
            type="date"
            name="toDate"
            value={formData.toDate}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-slate-500 mt-1">Leave blank if still active</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Employee Contribution (%) *</label>
          <input
            type="number"
            step="0.01"
            name="employeeContribution"
            placeholder="e.g., 12"
            value={formData.employeeContribution}
            onChange={handleChange}
            required
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Employer Contribution (%) *</label>
          <input
            type="number"
            step="0.01"
            name="employerContribution"
            placeholder="e.g., 12"
            value={formData.employerContribution}
            onChange={handleChange}
            required
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Description (Optional)</label>
        <textarea
          name="description"
          placeholder="e.g., FY 2025 rates approved by board"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium"
      >
        Save EPF Rate
      </button>
    </form>
  )
}
