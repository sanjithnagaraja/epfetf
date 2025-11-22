"use client"

export default function EmployeeList({ employees, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Employee ID</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Designation</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Shop</th>
            <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id} className="border-t hover:bg-slate-50">
              <td className="px-6 py-3">{emp.name}</td>
              <td className="px-6 py-3">{emp.employeeId}</td>
              <td className="px-6 py-3">{emp.designation}</td>
              <td className="px-6 py-3">{emp.shop?.name}</td>
              <td className="px-6 py-3 space-x-2">
                <button
                  onClick={() => onEdit(emp)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(emp._id)}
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
