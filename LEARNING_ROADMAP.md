# 7-Day React Frontend Learning Roadmap 🚀

## Your Goal
Build a presentation processing platform with authentication, file upload, and project management - **as a complete React beginner!**

---

## 📅 Week Overview

### **Day 1 (Monday): React Basics & Setup**
**Time: 3-4 hours**

**What You'll Learn:**
- What React is and why we use it
- Components (building blocks of React)
- JSX (HTML-like syntax in JavaScript)
- Props (passing data between components)
- Basic project structure

**What You'll Build:**
- ✅ Project setup with Vite
- ✅ Your first component (Login page)
- ✅ Basic styling with CSS

**Key Concepts:**
```javascript
// A React Component
function Welcome() {
  return <h1>Hello World!</h1>
}
```

---

### **Day 2 (Tuesday): State & User Input**
**Time: 4-5 hours**

**What You'll Learn:**
- `useState` hook (managing data that changes)
- Forms and input handling
- Event handlers (onClick, onChange)
- Conditional rendering (showing/hiding elements)

**What You'll Build:**
- ✅ Complete login form with validation
- ✅ Client brand input component
- ✅ Basic error messages

**Key Concepts:**
```javascript
const [username, setUsername] = useState('')
// username = current value
// setUsername = function to update it
```

---

### **Day 3 (Wednesday): Routing & Navigation**
**Time: 4-5 hours**

**What You'll Learn:**
- React Router (navigating between pages)
- Protected routes (blocking access without login)
- Navigation menus
- Passing data between pages

**What You'll Build:**
- ✅ Dashboard homepage
- ✅ Navigation between Login → Dashboard → Upload
- ✅ Route protection

**Key Concepts:**
```javascript
<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/dashboard" element={<Dashboard />} />
</Routes>
```

---

### **Day 4 (Thursday): File Upload & API Integration**
**Time: 5-6 hours**

**What You'll Learn:**
- File input handling
- Making API calls with `axios`
- `useEffect` hook (running code when component loads)
- Async/await (waiting for server responses)

**What You'll Build:**
- ✅ File uploader for .pptx files
- ✅ Connect to your backend API
- ✅ Send authentication requests

**Key Concepts:**
```javascript
const uploadFile = async (file) => {
  const response = await axios.post('/api/upload', formData)
}
```

---

### **Day 5 (Friday): Processing Status & Feedback**
**Time: 5-6 hours**

**What You'll Learn:**
- Loading states (spinners, progress bars)
- Polling (checking status repeatedly)
- Real-time updates
- Error handling

**What You'll Build:**
- ✅ Processing status display
- ✅ Progress bar/spinner
- ✅ Success/error notifications

**Key Concepts:**
```javascript
const [status, setStatus] = useState('idle') // idle, processing, complete
```

---

### **Day 6 (Saturday): Project Management & History**
**Time: 5-6 hours**

**What You'll Learn:**
- Lists and mapping data
- Local storage (saving data in browser)
- CRUD operations (Create, Read, Update, Delete)
- Component composition

**What You'll Build:**
- ✅ Project list/history view
- ✅ Project details page
- ✅ Save/load projects

**Key Concepts:**
```javascript
projects.map(project => <ProjectCard key={project.id} data={project} />)
```

---

### **Day 7 (Sunday): Polish & Deployment**
**Time: 4-5 hours**

**What You'll Learn:**
- CSS styling and layouts
- Responsive design (mobile-friendly)
- Environment variables
- Building for production

**What You'll Build:**
- ✅ Improved UI/styling
- ✅ Download functionality
- ✅ Preview pane for results
- ✅ Final testing and bug fixes

---

## 🛠️ Tech Stack (What We're Using)

| Tool | Purpose | Why It's Easy |
|------|---------|---------------|
| **React** | UI framework | Component-based, reusable code |
| **Vite** | Build tool | Super fast, simple setup |
| **React Router** | Navigation | Easy page switching |
| **Axios** | API calls | Simple HTTP requests |
| **CSS Modules** | Styling | Scoped styles, no conflicts |

---

## 📁 Project Structure (What You'll Build)

```
react-frontend/
├── src/
│   ├── components/          # Reusable UI pieces
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── FileUploader.jsx
│   │   └── ProjectCard.jsx
│   ├── pages/               # Full pages
│   │   ├── HomePage.jsx
│   │   ├── UploadPage.jsx
│   │   └── ProjectsPage.jsx
│   ├── services/            # API communication
│   │   └── api.js
│   ├── utils/               # Helper functions
│   │   └── auth.js
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── public/                  # Static files
└── package.json             # Dependencies
```

---

## 🎯 Feature Priority (Build in This Order)

### **Must Have (Days 1-5)**
1. ✅ Login page
2. ✅ Dashboard with navigation
3. ✅ File upload
4. ✅ Processing status
5. ✅ Download results

### **Should Have (Day 6)**
6. ✅ Project history
7. ✅ Brand input field

### **Nice to Have (Day 7)**
8. ✅ Preview pane
9. ✅ Better styling
10. ✅ Error handling

---

## 🚨 Beginner Tips

### 1. **Don't Panic About Errors**
Everyone gets them. Read the error message - React errors are helpful!

### 2. **Use Console.log() Everywhere**
```javascript
console.log('My variable:', username)
```

### 3. **Copy-Paste is OK (At First)**
Understand what you're copying, but don't reinvent the wheel.

### 4. **Ask Questions**
I'm here to help every step of the way!

### 5. **Take Breaks**
Coding for 8 hours straight = burnout. Take 10-min breaks every hour.

---

## 📚 Quick Reference

### **Component Template**
```javascript
import { useState } from 'react'

function MyComponent() {
  const [data, setData] = useState('')

  const handleClick = () => {
    setData('new value')
  }

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <p>{data}</p>
    </div>
  )
}

export default MyComponent
```

### **API Call Template**
```javascript
import axios from 'axios'

const API_URL = 'http://localhost:3000/api'

export const uploadFile = async (file) => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await axios.post(`${API_URL}/upload`, formData)
  return response.data
}
```

---

## 🎉 By Sunday, You'll Have:

✅ A working React application
✅ User authentication
✅ File upload with processing
✅ Project management
✅ A portfolio project you can show off!

---

## 💡 Daily Routine

1. **Morning (9-11 AM):** Learn concepts (watch tutorials, read docs)
2. **Afternoon (2-5 PM):** Build features (hands-on coding)
3. **Evening (7-9 PM):** Debug, test, improve

**Total: ~5 hours/day = 35 hours** (very doable!)

---

## 🆘 When You're Stuck

1. Read the error message carefully
2. Check your console.log() outputs
3. Ask me for help (describe what you expected vs. what happened)
4. Google: "React [your problem]" - Stack Overflow is your friend!

---

Ready to start? Let's go! 🚀
