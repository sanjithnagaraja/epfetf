"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"
import ShopForm from "../components/ShopForm"
import ShopList from "../components/ShopList"

export default function Shops() {
  const [shops, setShops] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingShop, setEditingShop] = useState(null)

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

  const handleSave = async (data) => {
    try {
      if (editingShop) {
        await api.put(`/shops/${editingShop._id}`, data)
      } else {
        await api.post("/shops", data)
      }
      fetchShops()
      setShowForm(false)
      setEditingShop(null)
    } catch (err) {
      console.error("Error saving shop:", err)
    }
  }

  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      try {
        await api.delete(`/shops/${id}`)
        fetchShops()
      } catch (err) {
        console.error("Error deleting shop:", err)
      }
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Shops</h1>
        <button
          onClick={() => {
            setEditingShop(null)
            setShowForm(!showForm)
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? "Cancel" : "Add Shop"}
        </button>
      </div>
      {showForm && <ShopForm shop={editingShop} onSave={handleSave} />}
      <ShopList
        shops={shops}
        onEdit={(shop) => {
          setEditingShop(shop)
          setShowForm(true)
        }}
        onDelete={handleDelete}
      />
    </div>
  )
}
