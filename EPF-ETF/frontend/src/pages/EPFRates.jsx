"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import EPFRateForm from "../components/EPFRateForm"
import EPFRateList from "../components/EPFRateList"

const API_BASE_URL = "http://localhost:5000/api/epf-rates"

export default function EPFRates() {
  const [rates, setRates] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingRate, setEditingRate] = useState(null)
  const [loading, setLoading] = useState(false)

  // 🔹 Fetch all EPF rates
  const fetchRates = async () => {
    setLoading(true)
    try {
      const res = await axios.get(API_BASE_URL)
      setRates(res.data)
    } catch (error) {
      console.error("Error fetching rates:", error)
      alert("Failed to fetch rates")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRates()
  }, [])

  // 🔹 Create or Update EPF rate
  const handleSave = async (rateData) => {
    try {
      if (editingRate) {
        await axios.put(`${API_BASE_URL}/${editingRate._id}`, rateData)
        alert("EPF rate updated successfully")
      } else {
        await axios.post(API_BASE_URL, rateData)
        alert("EPF rate created successfully")
      }
      setShowForm(false)
      setEditingRate(null)
      fetchRates()
    } catch (error) {
      console.error("Error saving rate:", error)
      alert(error.response?.data?.message || "Failed to save rate")
    }
  }

  // 🔹 Edit
  const handleEdit = (rate) => {
    setEditingRate(rate)
    setShowForm(true)
  }

  // 🔹 Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this rate?")) {
      try {
        await axios.delete(`${API_BASE_URL}/${id}`)
        alert("EPF rate deleted successfully")
        fetchRates()
      } catch (error) {
        console.error("Error deleting rate:", error)
        alert("Failed to delete rate")
      }
    }
  }

  // 🔹 Cancel
  const handleCancel = () => {
    setShowForm(false)
    setEditingRate(null)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold">EPF Rates</h1>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Add New Rate
          </button>
        )}
      </div>

      {showForm && <EPFRateForm rate={editingRate} onSave={handleSave} onCancel={handleCancel} />}

      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : (
        <EPFRateList rates={rates} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  )
}
