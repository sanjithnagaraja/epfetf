"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import ETFRateForm from "../components/ETFRateForm"
import ETFRateList from "../components/ETFRateList"

const API_BASE_URL = "http://localhost:5000/api/etf-rates"

export default function ETFRates() {
  const [rates, setRates] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingRate, setEditingRate] = useState(null)
  const [loading, setLoading] = useState(false)

  // 🔹 Fetch all ETF rates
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

  // 🔹 Create or Update ETF rate
  const handleSave = async (rateData) => {
    try {
      if (editingRate) {
        await axios.put(`${API_BASE_URL}/${editingRate._id}`, rateData)
        alert("ETF rate updated successfully")
      } else {
        await axios.post(API_BASE_URL, rateData)
        alert("ETF rate created successfully")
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
        alert("ETF rate deleted successfully")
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
        <h1 className="text-4xl font-bold">ETF Rates</h1>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Add New Rate
          </button>
        )}
      </div>

      {showForm && <ETFRateForm rate={editingRate} onSave={handleSave} onCancel={handleCancel} />}

      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : (
        <ETFRateList rates={rates} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  )
}
