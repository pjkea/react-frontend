// ============================================
// DAY 6: Projects Page Component
// ============================================
// This shows the list of all processed projects

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { projectAPI, uploadAPI } from '../services/api'
import '../styles/ProjectsPage.css'

function ProjectsPage() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================

  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  // ============================================
  // LIFECYCLE - Load projects when page loads
  // ============================================

  useEffect(() => {
    loadProjects()
  }, [])

  // ============================================
  // DATA FETCHING
  // ============================================

  const loadProjects = async () => {
    try {
      const data = await projectAPI.getAllProjects()
      setProjects(data)
    } catch (err) {
      setError('Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  // ============================================
  // EVENT HANDLERS
  // ============================================

  const handleDownload = async (project) => {
    try {
      const blob = await uploadAPI.downloadFile(project.jobId)

      // Create download link
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${project.name}_annotated.pptx`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      alert('Failed to download file')
    }
  }

  const handleDelete = async (projectId) => {
    if (!confirm('Are you sure you want to delete this project?')) {
      return
    }

    try {
      await projectAPI.deleteProject(projectId)
      // Reload projects
      loadProjects()
    } catch (err) {
      alert('Failed to delete project')
    }
  }

  // ============================================
  // HELPER FUNCTIONS
  // ============================================

  const getStatusBadge = (status) => {
    const badges = {
      completed: { class: 'status-completed', text: 'Completed' },
      processing: { class: 'status-processing', text: 'Processing' },
      failed: { class: 'status-failed', text: 'Failed' },
    }
    return badges[status] || badges.processing
  }

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="projects-container">
      {/* Header */}
      <header className="projects-header">
        <h1>Your Projects</h1>
        <div className="header-actions">
          <button onClick={() => navigate('/upload')} className="new-project-button">
            + New Project
          </button>
          <button onClick={() => navigate('/dashboard')} className="back-button">
            ← Dashboard
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="projects-main">
        {loading ? (
          <div className="loading">Loading projects...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : projects.length === 0 ? (
          // Empty State
          <div className="empty-state">
            <div className="empty-icon">📁</div>
            <h2>No Projects Yet</h2>
            <p>Upload your first presentation to get started</p>
            <button onClick={() => navigate('/upload')} className="empty-action-button">
              Upload Presentation
            </button>
          </div>
        ) : (
          // Projects List
          <div className="projects-grid">
            {projects.map((project) => {
              const badge = getStatusBadge(project.status)
              return (
                <div key={project.id} className="project-card">
                  <div className="project-header">
                    <h3>{project.name}</h3>
                    <span className={`status-badge ${badge.class}`}>{badge.text}</span>
                  </div>

                  <div className="project-details">
                    <div className="detail-item">
                      <strong>Brands:</strong> {project.brands}
                    </div>
                    <div className="detail-item">
                      <strong>File:</strong> {project.fileName}
                    </div>
                    <div className="detail-item">
                      <strong>Created:</strong>{' '}
                      {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="project-actions">
                    {project.status === 'completed' && (
                      <button
                        onClick={() => handleDownload(project)}
                        className="action-button download"
                      >
                        📥 Download
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="action-button delete"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

export default ProjectsPage
