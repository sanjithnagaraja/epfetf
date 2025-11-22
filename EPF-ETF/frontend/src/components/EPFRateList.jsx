"use client"

export default function EPFRateList({ rates, onEdit, onDelete, loading }) {
  const formatDate = (date) => {
    return date
      ? new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
      : "N/A"
  }

  const getStatus = (rate) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const fromDate = new Date(rate.fromDate)
    fromDate.setHours(0, 0, 0, 0)
    const toDate = rate.toDate ? new Date(rate.toDate) : null
    if (toDate) toDate.setHours(0, 0, 0, 0)

    if (toDate && today > toDate) return "Expired"
    if (today < fromDate) return "Upcoming"
    return "Active"
  }

  if (loading) {
    return <div className="bg-white rounded-lg shadow p-6 text-center text-slate-600">Loading rates...</div>
  }

  if (!rates || !Array.isArray(rates) || rates.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <p className="text-slate-600">No EPF rates found. Add one to get started.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left font-semibold text-slate-700">From Date</th>
            <th className="px-6 py-3 text-left font-semibold text-slate-700">To Date</th>
            <th className="px-6 py-3 text-left font-semibold text-slate-700">Status</th>
            <th className="px-6 py-3 text-right font-semibold text-slate-700">Employee %</th>
            <th className="px-6 py-3 text-right font-semibold text-slate-700">Employer %</th>
            <th className="px-6 py-3 text-left font-semibold text-slate-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rates.map((rate) => (
            <tr key={rate._id} className="border-t hover:bg-slate-50">
              <td className="px-6 py-3 text-slate-600">{formatDate(rate.fromDate)}</td>
              <td className="px-6 py-3 text-slate-600">{formatDate(rate.toDate)}</td>
              <td className="px-6 py-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    getStatus(rate) === "Active"
                      ? "bg-green-100 text-green-700"
                      : getStatus(rate) === "Expired"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {getStatus(rate)}
                </span>
              </td>
              <td className="px-6 py-3 text-right text-slate-600 font-medium">{rate.employeeContribution}%</td>
              <td className="px-6 py-3 text-right text-slate-600 font-medium">{rate.employerContribution}%</td>
              <td className="px-6 py-3 space-x-2">
                <button
                  onClick={() => onEdit(rate)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600 font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure?")) onDelete(rate._id)
                  }}
                  className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600 font-medium"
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
