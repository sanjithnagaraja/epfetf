import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Dashboard from "./pages/Dashboard"
import Shops from "./pages/Shops"
import Employees from "./pages/Employees"
import EPFRates from "./pages/EPFRates"
import ETFRates from "./pages/ETFRates"
import Reports from "./pages/Reports"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="shops" element={<Shops />} />
          <Route path="employees" element={<Employees />} />
          <Route path="epf-rates" element={<EPFRates />} />
          <Route path="etf-rates" element={<ETFRates />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
