// ============================================
// Authentication Utilities
// ============================================

const TOKEN_KEY = 'auth_token'
const USER_KEY = 'user_data'

// ============================================
// Token Management
// ============================================

export const saveToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token)
}

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY)
}

export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY)
}

// ============================================
// User Data Management
// ============================================

export const saveUser = (user) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const getUser = () => {
  const user = localStorage.getItem(USER_KEY)
  return user ? JSON.parse(user) : null
}

export const removeUser = () => {
  localStorage.removeItem(USER_KEY)
}

// ============================================
// Authentication Status
// ============================================

export const isAuthenticated = () => {
  return !!getToken()
}

// ============================================
// Logout
// ============================================

export const logout = () => {
  removeToken()
  removeUser()
}
