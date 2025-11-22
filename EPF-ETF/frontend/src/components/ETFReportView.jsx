"use client"

import jsPDF from "jspdf"
import "jspdf-autotable"

import { PDFDocument, rgb, StandardFonts } from "pdf-lib"
import { useState } from "react";

export default function ETFReportView({ data }) {

  
    const [bankName, setBankName] = useState("");
  const [chequeNumber, setChequeNumber] = useState("");

const fmt = (v) => (v ? v.toFixed(2) : "0.00")

const handleExportPDF = async () => {
  try {
    // Load your official ETF form
    const formUrl = "/forms/Etf.pdf"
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
        x: 380,
        y: height - 95,
        size: 10,
        font,
      })
      page.drawText(` ${data.employees?.length || 0}`, {
      x: 540,
      y: height - 95,
      size: 10,
      font,
    })
    page.drawText(`${data.shop?.location || "-"}`, {
      x: 60,
      y: height - 127,
      size: 12,
      font,
    })
    page.drawText(
      `Period: ${data.fromDate.split("T")[0]} to ${data.toDate.split("T")[0]}`,
      {
        x: 60,
        y: height - 150,
        size: 9,
        font,
      }
    )
    page.drawText(`No. of Employees: ${data.employees?.length || 0}`, {
      x: 60,
      y: height - 160,
      size: 9,
      font,
    })


    drawRight(page,fmt(data.shopTotals.epfTotal),555, height - 140,9,font)
      drawRight(page,fmt(data.shopTotals.epfTotal),555, height - 178,9,font)
      
      // Bank DETAILS
      page.drawText(`${chequeNumber || ""}`, {
          x: 515,
          y: height - 195,
          size: 9,
          font,
        })

        page.drawText(`${bankName || ""}`, {
          x: 515,
          y: height - 212,
          size: 9,
          font,
        })


    // ========== EMPLOYEE TABLE ==========
    const startY = height - 280
    const rowGap = 23

    data.employees?.slice(0, 15).forEach((emp, idx) => {
      const y = startY - idx * rowGap - 4

      page.drawText(emp.name || "-", { x: 75, y, size: 10, font })
      page.drawText(emp.email || "-", { x: 310, y, size: 10, font }) // NIC mapped to email
      page.drawText(emp.employeeId || "-", { x: 430, y, size: 10, font })
      // page.drawText(fmt(emp.totals.etf), { x: 515, y, size: 10, font })
      drawRight(page,fmt(emp.totals.etf),557, y,10,font)
    })

    // ========== TOTALS SECTION ==========
    const totalY = height - 540
    // page.drawText(`Total Gross: Rs. ${fmt(data.shopTotals.gross)}`, {
    //   x: 60,
    //   y: totalY,
    //   size: 9,
    //   font,
    // })

    drawRight(page,fmt(data.shopTotals.etf),557, totalY - 220 ,10,font)
    // page.drawText(`Total ETF: Rs. ${fmt(data.shopTotals.etf)}`, {
    //   x: 60,
    //   y: totalY - 16,
    //   size: 9,
    //   font,
    // })

    // ========== SIGNATURE / FOOTER ==========
    const signY = 70
    // page.drawText(data.shop?.ownerName || "-", { x: 100, y: signY, size: 8, font })
    // page.drawText(new Date().toLocaleDateString(), { x: 470, y: signY, size: 8, font })

    // ========== SAVE FILE ==========
    const pdfBytes = await pdfDoc.save()
    const blob = new Blob([pdfBytes], { type: "application/pdf" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ETF_Report_${data.shop?.name}_${data.fromDate.split("T")[0]}_${data.toDate.split("T")[0]}.pdf`
    a.click()
    URL.revokeObjectURL(url)

  } catch (error) {
    console.error("Error exporting ETF PDF:", error)
  }
}


  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-green-600">ETF Report</h2>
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

      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <p className="text-sm text-green-600 font-medium">Total Gross</p>
          <p className="text-2xl font-bold text-green-700">{data.shopTotals.gross.toFixed(2)}</p>
        </div>
        <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
          <p className="text-sm text-emerald-600 font-medium">Total ETF</p>
          <p className="text-2xl font-bold text-emerald-700">{data.shopTotals.etf.toFixed(2)}</p>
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
                <thead className="bg-green-600 text-white">
                  <tr>
                    <th className="border px-3 py-2 text-left">Month</th>
                    <th className="border px-3 py-2 text-right">Gross Salary</th>
                    <th className="border px-3 py-2 text-right">ETF Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {emp.months.map((month, idx) => (
                    <tr key={idx} className="hover:bg-green-100">
                      <td className="border px-3 py-2 font-medium">{month.month}</td>
                      <td className="border px-3 py-2 text-right">{month.gross.toFixed(2)}</td>
                      <td className="border px-3 py-2 text-right text-emerald-700 font-bold">{month.etf.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr className="bg-green-100 font-bold">
                    <td className="border px-3 py-2">Total</td>
                    <td className="border px-3 py-2 text-right">{emp.totals.gross.toFixed(2)}</td>
                    <td className="border px-3 py-2 text-right text-emerald-700">{emp.totals.etf.toFixed(2)}</td>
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
