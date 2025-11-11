// ============================================
// API Service - Makes HTTP requests to backend
// ============================================

import axios from 'axios'

// Get the API URL from environment variables
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// Create an axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add authentication token to requests automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// ============================================
// AUTHENTICATION ENDPOINTS
// ============================================

export const authAPI = {
  // Login user
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password })
    return response.data
  },

  // Logout user
  logout: async () => {
    const response = await api.post('/auth/logout')
    return response.data
  },

  // Get current user info
  getCurrentUser: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },
}

// ============================================
// FILE UPLOAD ENDPOINTS
// ============================================

export const uploadAPI = {
  // Upload presentation file
  uploadPresentation: async (file, brands, projectName) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('brands', brands)
    formData.append('projectName', projectName)

    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  // Check processing status
  getProcessingStatus: async (jobId) => {
    const response = await api.get(`/upload/status/${jobId}`)
    return response.data
  },

  // Download processed file
  downloadFile: async (jobId) => {
    const response = await api.get(`/upload/download/${jobId}`, {
      responseType: 'blob',
    })
    return response.data
  },
}

// ============================================
// PROJECT MANAGEMENT ENDPOINTS
// ============================================

export const projectAPI = {
  // Get all projects
  getAllProjects: async () => {
    const response = await api.get('/projects')
    return response.data
  },

  // Get single project
  getProject: async (projectId) => {
    const response = await api.get(`/projects/${projectId}`)
    return response.data
  },

  // Delete project
  deleteProject: async (projectId) => {
    const response = await api.delete(`/projects/${projectId}`)
    return response.data
  },
}

export default api
