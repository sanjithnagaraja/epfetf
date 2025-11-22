"use client"

import { PDFDocument, rgb, StandardFonts } from "pdf-lib"

export default function ReportView({ data, type }) {
  const fmt = (v) => (v ? v.toFixed(2) : "0.00")

  const handleExportPDF = async () => {
    try {
      const formUrl = "/forms/RemittanceForm.pdf"
      const existingPdfBytes = await fetch(formUrl).then((res) => res.arrayBuffer())

      // 2️⃣ Load the PDF
      const pdfDoc = await PDFDocument.load(existingPdfBytes)
      const pages = pdfDoc.getPages()
      const page = pages[0]
      const { width, height } = page.getSize()

      // 3️⃣ Convert the existing PDF to an image and draw it as background
      const bgPdf = await PDFDocument.load(existingPdfBytes)
      const [bgPage] = await pdfDoc.copyPages(bgPdf, [0])
      page.drawPage(bgPage)

      // 4️⃣ Write “Hello World” on top of the form
      page.drawText("Hello World", {
        x: 250,           // horizontal position
        y: height - 200,  // vertical position from top
        size: 18,
        color: rgb(1, 0, 0), // red text
      })

      // 5️⃣ Save and download
      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "HelloOverlay.pdf"
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error("Error exporting Remittance form:", err)
    }
  }
  // ==========================
  // 🧭 UI PREVIEW SECTION
  // ==========================
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-4">
        <button
          onClick={handleExportPDF}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Export R4 Remittance Form (PDF)
        </button>
      </div>

      {type === "shop" ? (
        <div>
          <h2 className="text-2xl font-bold mb-4">Shop Report</h2>
          <p className="mb-4">
            Shop: <strong>{data.shop?.name}</strong> | Month: <strong>{data.month}</strong> | Year:{" "}
            <strong>{data.year}</strong>
          </p>

          <table className="w-full border-collapse">
            <thead className="bg-slate-100">
              <tr>
                <th className="border px-4 py-2 text-left">Employee</th>
                <th className="border px-4 py-2 text-right">Gross Salary</th>
                <th className="border px-4 py-2 text-right">EPF</th>
                <th className="border px-4 py-2 text-right">ETF</th>
                <th className="border px-4 py-2 text-right">Deduction</th>
                <th className="border px-4 py-2 text-right">Net Salary</th>
              </tr>
            </thead>
            <tbody>
              {data.employees?.map((emp, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="border px-4 py-2">{emp.name}</td>
                  <td className="border px-4 py-2 text-right">{fmt(emp.grossSalary)}</td>
                  <td className="border px-4 py-2 text-right">{fmt(emp.epfContribution)}</td>
                  <td className="border px-4 py-2 text-right">{fmt(emp.etfContribution)}</td>
                  <td className="border px-4 py-2 text-right">{fmt(emp.totalDeduction)}</td>
                  <td className="border px-4 py-2 text-right">{fmt(emp.netSalary)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 border-t pt-4 grid grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <p className="text-sm text-gray-600">Total Gross</p>
              <p className="text-xl font-bold">{fmt(data.totals?.totalGrossSalary)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total EPF</p>
              <p className="text-xl font-bold">{fmt(data.totals?.totalEPF)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total ETF</p>
              <p className="text-xl font-bold">{fmt(data.totals?.totalETF)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Deduction</p>
              <p className="text-xl font-bold">{fmt(data.totals?.totalDeduction)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Net</p>
              <p className="text-xl font-bold">{fmt(data.totals?.totalNetSalary)}</p>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-2xl font-bold mb-4">Employee Report</h2>
          <p className="mb-4">
            Employee: <strong>{data.employee?.name}</strong>
          </p>
        </div>
      )}
    </div>
  )
}
