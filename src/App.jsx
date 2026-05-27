import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'

import { LandingPage }  from './pages/Landing'
import { LoginPage }    from './pages/Login'
import { RegisterPage } from './pages/Register'
import { DashboardPage } from './pages/Dashboard'
import { StudioPage }   from './pages/Studio'
import { ImageTo3DPage } from './pages/ImageTo3D'
import { HistoryPage }  from './pages/History'
import { ProfilePage }  from './pages/Profile'
import { SettingsPage } from './pages/Settings'
import { AppLayout }    from './components/layout/AppLayout'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuthStore()
  if (loading) return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--black)' }}>
      <div className="spinner spinner-lg" />
    </div>
  )
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const { init } = useAuthStore()
  useEffect(() => { init() }, [])

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/" element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }>
          <Route path="dashboard"    element={<DashboardPage />} />
          <Route path="studio"       element={<StudioPage />} />
          <Route path="image-to-3d"  element={<ImageTo3DPage />} />
          <Route path="history"      element={<HistoryPage />} />
          <Route path="profile"      element={<ProfilePage />} />
          <Route path="settings"     element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#121a16',
            color: '#f0f5f2',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 8,
            fontFamily: 'DM Sans, system-ui, sans-serif',
            fontSize: 13,
          },
          success: { iconTheme: { primary: '#00e87a', secondary: '#080c0a' } },
          error: { iconTheme: { primary: '#ff4d4d', secondary: '#080c0a' } },
        }}
      />
    </>
  )
}
