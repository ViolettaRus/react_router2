import { createBrowserRouter, createRoutesFromElements, Route, Navigate, redirect } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Profile from './components/Profile'
import Settings from './components/Settings'
import Stats, { statsLoader } from './components/Stats'
import ProtectedRoute from './components/ProtectedRoute'

// Loader для защиты маршрута
function protectedLoader({ request }) {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
  if (!isAuthenticated) {
    const url = new URL(request.url)
    return redirect(`/login?from=${encodeURIComponent(url.pathname)}`)
  }
  return null
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
        loader={protectedLoader}
      >
        <Route index element={<Navigate to="/dashboard/profile" replace />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route 
          path="stats" 
          element={<Stats />} 
          loader={statsLoader}
        />
      </Route>
    </Route>
  )
)

export default router

