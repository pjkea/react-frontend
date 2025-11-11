# Presentation Processor Frontend 🎯

A React-based web application for processing PowerPoint presentations with AI-powered brand analysis.

---

## ✨ Features

### Core Functionality
- **User Authentication** - Secure login with role-based access
- **File Upload** - Upload .pptx presentations for processing
- **Real-time Processing** - Track processing status with live updates
- **Project Management** - View and manage processed presentations
- **Download Results** - Download annotated presentations

### User Experience
- **Dashboard** - Clean overview of projects and actions
- **Progress Tracking** - Visual feedback during processing
- **Project History** - Browse and manage past projects
- **Responsive Design** - Works on desktop and mobile

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- Backend API running on port 3000
- npm or yarn package manager

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
# Edit .env file with your backend URL

# 3. Start development server
npm run dev

# 4. Open browser
# Navigate to http://localhost:5173
```

---

## 📖 Documentation

- **[GETTING_STARTED.md](GETTING_STARTED.md)** - Setup instructions and troubleshooting
- **[LEARNING_ROADMAP.md](LEARNING_ROADMAP.md)** - 7-day learning plan for beginners
- **[DAY_BY_DAY_GUIDE.md](DAY_BY_DAY_GUIDE.md)** - Detailed daily tasks and goals

---

## 🏗️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| React Router | Page navigation |
| Axios | HTTP requests |
| CSS3 | Styling |

---

## 📁 Project Structure

```
src/
├── components/      # Reusable components
├── pages/           # Page components
├── services/        # API integration
├── utils/           # Helper functions
└── styles/          # CSS files
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
VITE_AUTH_TOKEN_KEY=auth_token
VITE_MAX_FILE_SIZE=50000000
VITE_ALLOWED_FILE_TYPES=.pptx,.ppt
VITE_APP_NAME=Presentation Processor
```

---

## 🎮 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## 🌐 API Endpoints

The frontend expects the following backend endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### File Upload
- `POST /api/upload` - Upload presentation
- `GET /api/upload/status/:jobId` - Check processing status
- `GET /api/upload/download/:jobId` - Download processed file

### Projects
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get project details
- `DELETE /api/projects/:id` - Delete project

---

## 🎨 Features by Page

### Login Page (`/login`)
- Username/password authentication
- Form validation
- Error handling
- Redirect to dashboard on success

### Dashboard (`/dashboard`)
- Welcome message
- Action cards (Upload, Projects, Settings)
- Quick statistics
- Navigation menu

### Upload Page (`/upload`)
- Project name input
- Brand names input (comma-separated)
- File upload (.pptx)
- Real-time processing status
- Progress bar with step indicators

### Projects Page (`/projects`)
- List of all projects
- Project cards with details
- Download completed presentations
- Delete projects
- Filter by status

---

## 🔐 Authentication Flow

1. User enters credentials on login page
2. Frontend sends POST request to `/api/auth/login`
3. Backend returns JWT token and user data
4. Token saved to localStorage
5. Token included in all subsequent requests
6. Protected routes check for valid token
7. Logout clears token and redirects to login

---

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** < 768px

---

## 🐛 Troubleshooting

### Common Issues

**App won't start**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Login fails**
- Check backend is running
- Verify API URL in .env
- Check browser console for errors
- Verify credentials

**File upload fails**
- Check file is .pptx format
- Verify file size < 50MB
- Check backend upload endpoint
- Review network tab in browser devtools

---

## 🎯 Learning Path

### Week 1: Beginner (This Week!)
- Follow `LEARNING_ROADMAP.md`
- Complete basic features
- Get app running end-to-end

### Week 2: Improvements
- Add user registration
- Implement preview pane
- Add more file formats
- Improve error handling

### Week 3: Advanced Features
- Real-time WebSocket updates
- Batch upload
- Advanced filtering
- Export analytics

---

## 🤝 Contributing

This is a learning project! Feel free to:
- Experiment with the code
- Add new features
- Improve styling
- Fix bugs
- Share with others

---

## 📝 License

This project is for educational purposes.

---

## 🆘 Getting Help

1. **Check documentation** - Read GETTING_STARTED.md
2. **Browser console** - Look for error messages (F12)
3. **Google errors** - Stack Overflow is your friend
4. **React docs** - https://react.dev
5. **Ask for help** - Describe what you tried and what happened

---

## 🎉 Built By

A complete React beginner following a 7-day intensive learning plan!

---

## ⚡ Performance

- Lazy loading for routes (optional improvement)
- Code splitting with Vite
- Optimized production builds
- Minimal bundle size

---

**Happy Coding! 🚀**

Start with `GETTING_STARTED.md` and follow the 7-day roadmap!
