import { NavLink, Routes, Route } from "react-router-dom"
import Register from "./Register"
import Login from "./Login"
import Dashboard from "./Dashboard"
import AddProduct from "./AddProduct"
import ExpiryStatus from "./ExpiryStatus"
import NotificationListener from "./SocketListener"
import ManageDicount from "./getProductDiscount"
import "./App.css"
import ScanMain from "./scanMain"
import ProtectedRoute from "./assets/ProctedRoute"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ProductSearch } from "./searchBar"

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="app-container">
      <nav className="navbar">
        {/* Brand */}
        <a className="app-brand" onClick={() => navigate(isLoggedIn ? "/dashboard" : "/login")} style={{ cursor: "pointer" }}>
          <span className="brand-icon">🥗</span>
          Food<span className="brand-dot">Expiry</span>
        </a>

        {/* Nav Links */}
        <ul className="nav-list">
          {!isLoggedIn && (
            <>
              <li>
                <NavLink to="/register" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  📝 Register
                </NavLink>
              </li>
              <li>
                <NavLink to="/login" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  🔐 Login
                </NavLink>
              </li>
            </>
          )}
          {isLoggedIn && (
            <>
              <li>
                <NavLink to="/dashboard" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  📊 Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink to="/addProduct" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  ➕ Add Product
                </NavLink>
              </li>
              <li>
                <NavLink to="/expiryStatus" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  ⏱ Expiry
                </NavLink>
              </li>
              <li>
                <NavLink to="/notification" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  🔔 Alerts
                </NavLink>
              </li>
              <li>
                <NavLink to="/discount" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  🏷 Discount
                </NavLink>
              </li>
              <li>
                <NavLink to="/scan" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  📷 Scan
                </NavLink>
              </li>
              <li>
                <NavLink to="/search" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
                  🔍 Search
                </NavLink>
              </li>
              <li>
                <span
                  className="nav-link logout-btn"
                  onClick={() => {
                    setIsLoggedIn(false)
                    navigate("/login")
                  }}
                >
                  🚪 Logout
                </span>
              </li>
            </>
          )}
        </ul>
      </nav>

      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/dashboard" element={<ProtectedRoute isAllowed={isLoggedIn}><Dashboard /></ProtectedRoute>} />
        <Route path="/addProduct" element={<ProtectedRoute isAllowed={isLoggedIn}><AddProduct /></ProtectedRoute>} />
        <Route path="/expiryStatus" element={<ProtectedRoute isAllowed={isLoggedIn}><ExpiryStatus /></ProtectedRoute>} />
        <Route path="/notification" element={<ProtectedRoute isAllowed={isLoggedIn}><NotificationListener /></ProtectedRoute>} />
        <Route path="/discount" element={<ProtectedRoute isAllowed={isLoggedIn}><ManageDicount /></ProtectedRoute>} />
        <Route path="/scan" element={<ProtectedRoute isAllowed={isLoggedIn}><ScanMain /></ProtectedRoute>} />
        <Route path="/search" element={<ProtectedRoute isAllowed={isLoggedIn}><ProductSearch /></ProtectedRoute>} />
      </Routes>
    </div>
  )
}
