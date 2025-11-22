"use client"

import { useState, useEffect } from "react"

export default function EmployeeForm({ shops, employee, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    designation: "",
    shop: "",
    email: "",
    phone: "",
    joinDate: "",
    salaryHistory: [{ basic: "", allowances: "", effectiveFrom: "" }],
  })

  const [salaryHistoryDisplay, setSalaryHistoryDisplay] = useState([])

 

  useEffect(() => {
    if (employee) {
      setFormData({
        ...employee,
        joinDate: employee.joinDate ? new Date(employee.joinDate).toISOString().split("T")[0] : "",
        salaryHistory: employee.salaryHistory?.map((s) => ({
          basic: s.basic,
          allowances: s.allowances,
          effectiveFrom: new Date(s.effectiveFrom).toISOString().split("T")[0],
        })) || [{ basic: "", allowances: "", effectiveFrom: "" }],
      })
      setSalaryHistoryDisplay(employee.salaryHistory || [])
    }
    
    
    
  }, [employee])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSalaryChange = (index, field, value) => {
    const newHistory = [...formData.salaryHistory]
    newHistory[index][field] = value
    setFormData({ ...formData, salaryHistory: newHistory })
  }

  const addSalaryEntry = () => {
    setFormData({
      ...formData,
      salaryHistory: [...formData.salaryHistory, { basic: "", allowances: "", effectiveFrom: "" }],
    })
  }

  const removeSalaryEntry = (index) => {
    const newHistory = formData.salaryHistory.filter((_, i) => i !== index)
    setFormData({ ...formData, salaryHistory: newHistory })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.joinDate) {
      alert("Please select join date")
      return
    }
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6 space-y-6">
      {/* Basic Information Section */}
      <div>
        <h3 className="text-lg font-semibold mb-4 text-slate-700">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Employee Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Employee ID *</label>
            <input
              type="text"
              name="employeeId"
              placeholder="e.g., EMP001"
              value={formData.employeeId}
              onChange={handleChange}
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Designation</label>
            <input
              type="text"
              name="designation"
              placeholder="e.g., Manager"
              value={formData.designation}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Shop *</label>
            <select
              name="shop"
              value={formData.shop}
              onChange={handleChange}
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={`${employee? employee.shop.name:""}`}>{`${employee? employee.shop.name:"Select Shop"}`}</option>
               {shops.map((shop) => !employee && (
                <option key={shop._id} value={shop._id}>
                  {shop.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Nic</label>
            <input
              type="text"
              name="email"
              placeholder="12456387v"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="1234567890"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Join Date Section */}
      <div>
        <h3 className="text-lg font-semibold mb-4 text-slate-700">Employment Date</h3>
        <div className="max-w-sm">
          <label className="block text-sm font-medium text-slate-600 mb-1">Join Date *</label>
          <input
            type="date"
            name="joinDate"
            value={formData.joinDate}
            onChange={handleChange}
            required
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-slate-500 mt-1">Select the date when employee joined</p>
        </div>
      </div>

      {/* Salary History Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-700">Salary History</h3>
          <button
            type="button"
            onClick={addSalaryEntry}
            className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700"
          >
            + Add Salary Entry
          </button>
        </div>

        <div className="space-y-4 bg-slate-50 rounded-lg p-4">
          {formData.salaryHistory.map((salary, index) => (
            <div key={index} className="bg-white rounded-lg p-4 border border-slate-200">
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-medium text-slate-700">Entry #{index + 1}</h4>
                {formData.salaryHistory.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSalaryEntry(index)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Effective From *</label>
                  <input
                    type="date"
                    value={salary.effectiveFrom}
                    onChange={(e) => handleSalaryChange(index, "effectiveFrom", e.target.value)}
                    required
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Basic Salary *</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={salary.basic}
                    onChange={(e) => handleSalaryChange(index, "basic", e.target.value)}
                    required
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Allowances</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={salary.allowances}
                    onChange={(e) => handleSalaryChange(index, "allowances", e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4 pt-4 border-t">
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium">
          Save Employee
        </button>
      </div>
    </form>
  )
}
