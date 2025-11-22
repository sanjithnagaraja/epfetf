"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"
import EmployeeForm from "../components/EmployeeForm"
import EmployeeList from "../components/EmployeeList"

export default function Employees() {
  const [employees, setEmployees] = useState([])
  const [shops, setShops] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)

  useEffect(() => {
    fetchEmployees()
    fetchShops()
  }, [])

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees")
      
      setEmployees(res.data)
    } catch (err) {
      console.error("Error fetching employees:", err)
    }
  }

  const fetchShops = async () => {
    try {
      const res = await api.get("/shops")
      setShops(res.data)
    } catch (err) {
      console.error("Error fetching shops:", err)
    }
  }

  const handleSave = async (data) => {
    try {
      if (editingEmployee) {
        await api.put(`/employees/${editingEmployee._id}`, data)
      } else {
        await api.post("/employees", data)
      }
      fetchEmployees()
      setShowForm(false)
      setEditingEmployee(null)
    } catch (err) {
      console.error("Error saving employee:", err)
    }
  }

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      try {
        await api.delete(`/employees/${id}`)
        fetchEmployees()
      } catch (err) {
        console.error("Error deleting employee:", err)
      }
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Employees</h1>
        <button
          onClick={() => {
            setEditingEmployee(null)
            setShowForm(!showForm)
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? "Cancel" : "Add Employee"}
        </button>
      </div>
      {showForm && <EmployeeForm shops={shops} employee={editingEmployee} onSave={handleSave} />}
      <EmployeeList
        employees={employees}
        onEdit={(employee) => {
          setEditingEmployee(employee)
          setShowForm(true)
        }}
        onDelete={handleDelete}
      />
    </div>
  )
}
