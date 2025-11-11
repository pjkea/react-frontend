// ============================================
// DAY 4-5: Upload Page Component
// ============================================
// This is where users upload their presentations

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { uploadAPI } from '../services/api'
import '../styles/UploadPage.css'

function UploadPage() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================

  const [projectName, setProjectName] = useState('')
  const [brands, setBrands] = useState('')
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [jobId, setJobId] = useState(null)
  const [statusMessage, setStatusMessage] = useState('')

  const navigate = useNavigate()

  // ============================================
  // EVENT HANDLERS
  // ============================================

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]

    // Validate file type
    if (selectedFile && !selectedFile.name.endsWith('.pptx')) {
      setError('Please select a .pptx file')
      setFile(null)
      return
    }

    // Validate file size (50MB max)
    if (selectedFile && selectedFile.size > 50000000) {
      setError('File size must be less than 50MB')
      setFile(null)
      return
    }

    setFile(selectedFile)
    setError('')
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validation
    if (!projectName) {
      setError('Please enter a project name')
      return
    }

    if (!brands) {
      setError('Please enter at least one brand name')
      return
    }

    if (!file) {
      setError('Please select a file to upload')
      return
    }

    setUploading(true)
    setError('')

    try {
      // Upload file
      const response = await uploadAPI.uploadPresentation(file, brands, projectName)

      setJobId(response.jobId)
      setUploading(false)
      setProcessing(true)

      // Start polling for status
      pollProcessingStatus(response.jobId)
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please try again.')
      setUploading(false)
    }
  }

  // Poll for processing status
  const pollProcessingStatus = async (id) => {
    const interval = setInterval(async () => {
      try {
        const status = await uploadAPI.getProcessingStatus(id)

        setStatusMessage(status.message)
        setProgress(status.progress)

        // If completed, stop polling
        if (status.status === 'completed') {
          clearInterval(interval)
          setProcessing(false)
          // Navigate to projects page after 2 seconds
          setTimeout(() => {
            navigate('/projects')
          }, 2000)
        }

        // If failed, stop polling
        if (status.status === 'failed') {
          clearInterval(interval)
          setProcessing(false)
          setError('Processing failed: ' + status.error)
        }
      } catch (err) {
        clearInterval(interval)
        setProcessing(false)
        setError('Failed to check processing status')
      }
    }, 2000) // Poll every 2 seconds
  }

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="upload-container">
      {/* Header */}
      <header className="upload-header">
        <h1>Upload Presentation</h1>
        <button onClick={() => navigate('/dashboard')} className="back-button">
          ← Back to Dashboard
        </button>
      </header>

      {/* Main Content */}
      <main className="upload-main">
        {!processing ? (
          // Upload Form
          <div className="upload-form-container">
            <form onSubmit={handleSubmit} className="upload-form">
              {/* Project Name */}
              <div className="form-group">
                <label htmlFor="projectName">Project Name</label>
                <input
                  type="text"
                  id="projectName"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g., Ghana Cleansing Bars Q2"
                  disabled={uploading}
                />
              </div>

              {/* Brand Names */}
              <div className="form-group">
                <label htmlFor="brands">Brand Names (comma-separated)</label>
                <input
                  type="text"
                  id="brands"
                  value={brands}
                  onChange={(e) => setBrands(e.target.value)}
                  placeholder="e.g., Sprite, Fanta, Coca-Cola"
                  disabled={uploading}
                />
                <small>Enter brand names separated by commas</small>
              </div>

              {/* File Upload */}
              <div className="form-group">
                <label htmlFor="file">Presentation File (.pptx)</label>
                <input
                  type="file"
                  id="file"
                  accept=".pptx"
                  onChange={handleFileChange}
                  disabled={uploading}
                />
                {file && (
                  <div className="file-info">
                    Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </div>
                )}
              </div>

              {/* Error Message */}
              {error && <div className="error-message">{error}</div>}

              {/* Submit Button */}
              <button type="submit" disabled={uploading} className="upload-button">
                {uploading ? 'Uploading...' : 'Upload & Process'}
              </button>
            </form>
          </div>
        ) : (
          // Processing Status
          <div className="processing-container">
            <div className="processing-content">
              <div className="spinner"></div>
              <h2>Processing Your Presentation</h2>
              <p className="status-message">{statusMessage}</p>

              {/* Progress Bar */}
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
              </div>
              <p className="progress-text">{progress}% Complete</p>

              {/* Processing Steps */}
              <div className="processing-steps">
                <div className={progress >= 20 ? 'step completed' : 'step'}>
                  ✓ Uploading file
                </div>
                <div className={progress >= 40 ? 'step completed' : 'step'}>
                  ✓ Parsing slides
                </div>
                <div className={progress >= 60 ? 'step completed' : 'step'}>
                  ✓ Analyzing brands
                </div>
                <div className={progress >= 80 ? 'step completed' : 'step'}>
                  ✓ Generating commentary
                </div>
                <div className={progress >= 100 ? 'step completed' : 'step'}>
                  ✓ Finalizing document
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default UploadPage
