import './App.css'
import { useState, useContext, useEffect } from 'react'
import { AuthProvider, AuthContext } from './context/AuthContext'
import Login from './pages/Login'
import SuperAdminDashboard from './pages/superadmin/SuperAdminDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import UserDashboard from './pages/client/UserDashboard'

function AppContent() {
  const { user, isAuthenticated, logout } = useContext(AuthContext)
  const [currentRole, setCurrentRole] = useState(null)

  const handleLogin = (role) => {
    setCurrentRole(role)
  }

  const handleLogout = () => {
    logout()
    setCurrentRole(null)
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  switch (currentRole) {
    case 'superadmin':
      return <SuperAdminDashboard />
    case 'admin':
      return <AdminDashboard onLogout={handleLogout} />
    case 'user':
      return <UserDashboard onLogout={handleLogout} />
    default:
      return <Login onLogin={handleLogin} />
  }
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App