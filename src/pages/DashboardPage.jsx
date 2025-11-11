// ============================================
// DAY 3: Dashboard Page Component
// ============================================
// This is the main page users see after logging in

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUser, logout } from '../utils/auth'
import '../styles/DashboardPage.css'

function DashboardPage() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================

  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  // ============================================
  // LIFECYCLE - Runs when component loads
  // ============================================

  useEffect(() => {
    // Get user data from localStorage
    const userData = getUser()
    setUser(userData)
  }, []) // Empty array = run once when component mounts

  // ============================================
  // EVENT HANDLERS
  // ============================================

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navigateToUpload = () => {
    navigate('/upload')
  }

  const navigateToProjects = () => {
    navigate('/projects')
  }

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1>Presentation Processor</h1>
        <div className="user-info">
          <span>Hello, {user?.name || 'User'} 👋</span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>Welcome to your Dashboard</h2>
          <p>Process presentations with AI-powered brand analysis</p>
        </div>

        {/* Action Cards */}
        <div className="action-cards">
          {/* Upload Card */}
          <div className="action-card">
            <div className="card-icon">📤</div>
            <h3>Upload Presentation</h3>
            <p>Upload a .pptx file to process with Julius AI</p>
            <button onClick={navigateToUpload} className="card-button">
              Start Upload
            </button>
          </div>

          {/* Projects Card */}
          <div className="action-card">
            <div className="card-icon">📁</div>
            <h3>View Projects</h3>
            <p>Browse your processing history and results</p>
            <button onClick={navigateToProjects} className="card-button">
              View Projects
            </button>
          </div>

          {/* Settings Card */}
          <div className="action-card">
            <div className="card-icon">⚙️</div>
            <h3>Settings</h3>
            <p>Manage your account and preferences</p>
            <button className="card-button" disabled>
              Coming Soon
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="stats-section">
          <h3>Quick Stats</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">0</div>
              <div className="stat-label">Total Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">0</div>
              <div className="stat-label">Processing</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">0</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
