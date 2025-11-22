"use client"

import { useState } from "react"

export default function EmployeeReportForm({ employees, onSubmit, loading }) {
  const [formData, setFormData] = useState({
    employeeId: "",
    fromDate: "",
    toDate: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.employeeId || !formData.fromDate || !formData.toDate) {
      alert("Please fill all fields")
      return
    }
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Select Employee *</label>
        <select name="employeeId" value={formData.employeeId} onChange={handleChange} required>
          <option value="">Choose Employee</option>
          {employees.map((emp) => (
            <option key={emp._id} value={emp._id}>
              {emp.name} ({emp.nic || emp.employee_no})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">From Date *</label>
        <input type="date" name="fromDate" value={formData.fromDate} onChange={handleChange} required />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">To Date *</label>
        <input type="date" name="toDate" value={formData.toDate} onChange={handleChange} required />
      </div>

      <button type="submit" disabled={loading} className="btn btn-primary w-full disabled:opacity-50">
        {loading ? "Generating..." : "Generate Report"}
      </button>
    </form>
  )
}
