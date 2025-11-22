"use client"

import { useState, useEffect } from "react"

export default function ShopForm({ shop, onSave }) {
  const [formData, setFormData] = useState({
    shopId: "",
    name: "",
    location: "",
    manager: "",
    email: "",
    phone: "",
  })

  useEffect(() => {
    if (shop) {
      setFormData(shop)
    }
  }, [shop])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="shopId"
          placeholder="Shop ID (e.g., C/12547)"
          value={formData.shopId}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />
        <input
          type="text"
          name="name"
          placeholder="Shop Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />
        <input
          type="text"
          name="manager"
          placeholder="Manager Name"
          value={formData.manager}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
          className="border rounded px-3 py-2"
        />
      </div>
      <button type="submit" className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
        Save
      </button>
    </form>
  )
}
