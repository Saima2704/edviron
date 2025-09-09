import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./contexts/ThemeContext"
import { DashboardLayout } from "./components/DashboardLayout"
import { Dashboard } from "./pages/Dashboard"
import { Schools } from "./pages/Schools"
import { StatusCheck } from "./pages/StatusCheck"
import "./App.css"

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <DashboardLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/schools" element={<Schools />} />
              <Route path="/status-check" element={<StatusCheck />} />
            </Routes>
          </DashboardLayout>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
