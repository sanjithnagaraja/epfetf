"use client"

import jsPDF from "jspdf"
import "jspdf-autotable"

import { PDFDocument, rgb, StandardFonts } from "pdf-lib"
import { useState } from "react";

export default function EPFReportView({ data }) {

  const [bankName, setBankName] = useState("");
const [chequeNumber, setChequeNumber] = useState("");


  const fmt = (v) => (v ? v.toFixed(2) : "0.00")
  

  const handleExportPDF = async () => {
    try {
      // Load your official R4 / Remittance form
      const formUrl = "/forms/Epf.pdf"
      const existingPdfBytes = await fetch(formUrl).then((r) => r.arrayBuffer())

      // Load into pdf-lib
      const pdfDoc = await PDFDocument.load(existingPdfBytes)
      const [page] = pdfDoc.getPages()
      const { height } = page.getSize()
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica)

      const drawRight = (page, text, endX, y, size, font) => {
        const w = font.widthOfTextAtSize(text, size)
        page.drawText(text, {
          x: endX - w,
          y,
          size,
          font,
        })
      }


      // ========== HEADER ==========
      page.drawText(`${data.shop?.name || "-"}`, {
        x: 60,
        y: height - 110,
        size: 14,
        font,
        color: rgb(0, 0, 0),
      })
      page.drawText(`${data.shop?.shopId || "-"}`, {
        x: 450,
        y: height - 90,
        size: 10,
        font,
      })
      page.drawText(`${data.shop?.location || "-"}`, {
        x: 60,
        y: height - 127,
        size: 12,
        font,
      })
      page.drawText(`Period: ${data.fromDate.split("T")[0]} to ${data.toDate.split("T")[0]}`, {
        x: 60,
        y: height - 150,
        size: 9,
        font,
      })
      page.drawText(`No. of Employees: ${data.employees?.length || 0}`, {
        x: 60,
        y: height - 160,
        size: 9,
        font,
      })

      
      drawRight(page,fmt(data.shopTotals.epfTotal),535, height - 145,9,font)
      drawRight(page,fmt(data.shopTotals.epfTotal),535, height - 183,9,font)
      
      // Bank DETAILS
      page.drawText(`${chequeNumber || "-"}`, {
          x: 495,
          y: height - 202,
          size: 9,
          font,
        })

        page.drawText(`${bankName || "-"}`, {
          x: 420,
          y: height - 228,
          size: 9,
          font,
        })

      // ========== EMPLOYEE TABLE ==========
      const startY = height - 305
      const rowGap = 11

      data.employees?.slice(0, 15).forEach((emp, idx) => {
        console.log(emp);

        
        const y = startY - idx * rowGap -4
        // page.drawText(String(idx + 1), { x: 45, y, size: 8, font })
        page.drawText(emp.name || "-", { x: 55, y, size: 7, font })
        page.drawText(emp.email || "-", { x: 240, y, size: 7, font }) // for nic, i used as email
        page.drawText(emp.employeeId || "-", { x: 320, y, size: 7, font })
        drawRight(page,fmt(emp.totals.epfTotal),400, y,7,font)
        // page.drawText(fmt(emp.totals.epfTotal), { x: 367, y, size: 7, font })
        drawRight(page,fmt(emp.totals.epfEmployer),464, y,7,font)
        // page.drawText(fmt(emp.totals.epfEmployer), { x: 435, y, size: 7, font })
        drawRight(page,fmt(emp.totals.epfEmployee),522, y,7,font)
        // page.drawText(fmt(emp.totals.epfEmployee), { x: 492, y, size: 7, font })
        drawRight(page,fmt(emp.totals.gross),566, y,7,font)
        // page.drawText(fmt(emp.totals.gross), { x: 535, y, size: 7, font })
        
      })

      // ========== TOTALS SECTION ==========
      const totalY = height - 685
      // page.drawText(`Total Gross: Rs. ${fmt(data.shopTotals.gross)}`, { x: 60, y: totalY, size: 9, font })
      drawRight(page,fmt(data.shopTotals.epfTotal),403, totalY,9,font)
      // page.drawText(`${fmt(data.shopTotals.epfTotal)}`, { x: 363, y: totalY , size: 9, font })
      drawRight(page,fmt(data.shopTotals.epfEmployer),465, totalY,9,font)
      // page.drawText(`${fmt(data.shopTotals.epfEmployer)}`, {
      //   x: 423,
      //   y: totalY ,
      //   size: 9,
      //   font,
      // })
      
      drawRight(page,fmt(data.shopTotals.epfEmployee),524, totalY,9,font)
      // page.drawText(`${fmt(data.shopTotals.epfEmployee)}`, {
      //   x: 483,
      //   y: totalY ,
      //   size: 9,
      //   font,
      // })
      

      // ========== SIGNATURE / FOOTER ==========
      const signY = 70
      page.drawText(data.shop?.ownerName || "-", { x: 100, y: signY, size: 8, font })
      page.drawText(new Date().toLocaleDateString(), { x: 470, y: signY, size: 8, font })

      // ========== SAVE FILE ==========
      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `EPF_Report_${data.shop?.name}_${data.fromDate.split("T")[0]}_${data.toDate.split("T")[0]}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Error exporting EPF PDF:", error)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-blue-600">EPF Report</h2>
        <div className="flex gap-4 items-end mb-6">
          <div className="flex justify-center items-center gap-2 pr-4 border-r-2 border-black">
            <label className="text-sm font-medium text-gray-700">Bank Name</label>
            <input
              type="text"
              autoFocus
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className="border rounded px-3 py-2 w-48"
              placeholder="Enter bank name"
            />
          </div>

      <div className="flex justify-center items-center gap-2 pr-4 border-r-2 border-black">
    <label className="text-sm font-medium text-gray-700">Cheque Number</label>
    <input
      type="text"
      value={chequeNumber}
      onChange={(e) => setChequeNumber(e.target.value)}
      className="border rounded px-3 py-2 w-48"
      placeholder="Enter cheque no"
    />
  </div>

  <button
    onClick={handleExportPDF}
    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-medium"
  >
    Export PDF
  </button>
</div>

      </div>

      <div className="mb-6 grid grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-600 font-medium">Total Gross</p>
          <p className="text-2xl font-bold text-blue-700">{data.shopTotals.gross.toFixed(2)}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <p className="text-sm text-green-600 font-medium">Employee Contribution</p>
          <p className="text-2xl font-bold text-green-700">{data.shopTotals.epfEmployee.toFixed(2)}</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
          <p className="text-sm text-orange-600 font-medium">Employer Contribution</p>
          <p className="text-2xl font-bold text-orange-700">{data.shopTotals.epfEmployer.toFixed(2)}</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <p className="text-sm text-purple-600 font-medium">Total EPF</p>
          <p className="text-2xl font-bold text-purple-700">{data.shopTotals.epfTotal.toFixed(2)}</p>
        </div>
      </div>

      <div className="space-y-8">
        {data.employees.map((emp) => (
          <div key={emp._id} className="border rounded-lg p-4 bg-slate-50">
            <h3 className="text-lg font-bold text-slate-800 mb-4">
              {emp.name} <span className="text-sm text-slate-600">({emp.employeeId})</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="border px-3 py-2 text-left">Month</th>
                    <th className="border px-3 py-2 text-right">Gross Salary</th>
                    <th className="border px-3 py-2 text-right">Employee Share</th>
                    <th className="border px-3 py-2 text-right">Employer Share</th>
                    <th className="border px-3 py-2 text-right">Total EPF</th>
                  </tr>
                </thead>
                <tbody>
                  {emp.months.map((month, idx) => (
                    <tr key={idx} className="hover:bg-blue-100">
                      <td className="border px-3 py-2 font-medium">{month.month}</td>
                      <td className="border px-3 py-2 text-right">{month.gross.toFixed(2)}</td>
                      <td className="border px-3 py-2 text-right text-green-700 font-medium">
                        {month.epfEmployee.toFixed(2)}
                      </td>
                      <td className="border px-3 py-2 text-right text-orange-700 font-medium">
                        {month.epfEmployer.toFixed(2)}
                      </td>
                      <td className="border px-3 py-2 text-right text-purple-700 font-bold">
                        {month.epfTotal.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-blue-100 font-bold">
                    <td className="border px-3 py-2">Total</td>
                    <td className="border px-3 py-2 text-right">{emp.totals.gross.toFixed(2)}</td>
                    <td className="border px-3 py-2 text-right text-green-700">{emp.totals.epfEmployee.toFixed(2)}</td>
                    <td className="border px-3 py-2 text-right text-orange-700">{emp.totals.epfEmployer.toFixed(2)}</td>
                    <td className="border px-3 py-2 text-right text-purple-700">{emp.totals.epfTotal.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
