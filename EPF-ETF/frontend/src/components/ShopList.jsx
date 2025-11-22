"use client"

export default function ShopList({ shops, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold">Shop ID</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Location</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Manager</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {shops.map((shop) => (
            <tr key={shop._id} className="border-t hover:bg-slate-50">
              <td className="px-6 py-3 font-semibold text-blue-600">{shop.shopId}</td>
              <td className="px-6 py-3">{shop.name}</td>
              <td className="px-6 py-3">{shop.location}</td>
              <td className="px-6 py-3">{shop.manager}</td>
              <td className="px-6 py-3">{shop.email}</td>
              <td className="px-6 py-3 space-x-2">
                <button
                  onClick={() => onEdit(shop)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(shop._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
