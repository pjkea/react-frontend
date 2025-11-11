// ============================================
// Protected Route Component
// ============================================
// This prevents users from accessing pages if they're not logged in

import { Navigate } from 'react-router-dom'
import { isAuthenticated } from '../utils/auth'

function ProtectedRoute({ children }) {
  // Check if user is logged in
  if (!isAuthenticated()) {
    // If not logged in, redirect to login page
    return <Navigate to="/login" replace />
  }

  // If logged in, show the page
  return children
}

export default ProtectedRoute
