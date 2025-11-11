# Getting Started - Your First React Project 🎯

Welcome! This guide will help you get your React frontend up and running.

---

## 📋 Prerequisites

Before you start, make sure you have:

1. **Node.js** installed (version 16 or higher)
   - Check: `node --version`
   - Download: https://nodejs.org/

2. **npm** (comes with Node.js)
   - Check: `npm --version`

3. **A code editor** (VS Code recommended)
   - Download: https://code.visualstudio.com/

4. **Your backend server** running on `http://localhost:3000`

---

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Dependencies

```bash
npm install
```

This downloads all the libraries your project needs (React, React Router, Axios, etc.)

### Step 2: Start the Development Server

```bash
npm run dev
```

This starts your React app! You should see:

```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

### Step 3: Open in Browser

Open your browser and go to:
```
http://localhost:5173
```

You should see the login page!

---

## 🎮 How to Use the App

### 1. Login
- Username: `admin` (or whatever your backend expects)
- Password: `password123`

### 2. Dashboard
After logging in, you'll see:
- Upload Presentation button
- View Projects button
- Quick stats

### 3. Upload a Presentation
1. Click "Start Upload"
2. Enter a project name
3. Enter brand names (comma-separated)
4. Select a .pptx file
5. Click "Upload & Process"

### 4. View Projects
- See all your processed presentations
- Download completed files
- Delete old projects

---

## 📁 Project Structure Explained

```
react-frontend/
│
├── src/
│   ├── components/          # Reusable UI components
│   │   └── ProtectedRoute.jsx   # Blocks access to pages if not logged in
│   │
│   ├── pages/               # Full page components
│   │   ├── LoginPage.jsx        # Login form
│   │   ├── DashboardPage.jsx    # Main dashboard
│   │   ├── UploadPage.jsx       # File upload
│   │   └── ProjectsPage.jsx     # Project history
│   │
│   ├── services/            # API communication
│   │   └── api.js               # HTTP requests to backend
│   │
│   ├── utils/               # Helper functions
│   │   └── auth.js              # Authentication logic
│   │
│   ├── styles/              # CSS files
│   │   ├── LoginPage.css
│   │   ├── DashboardPage.css
│   │   ├── UploadPage.css
│   │   └── ProjectsPage.css
│   │
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
│
├── .env                     # Environment variables (API URL, etc.)
├── package.json             # Project dependencies
└── vite.config.js           # Build configuration
```

---

## 🔧 Configuration

### Backend API URL

Edit `.env` to point to your backend:

```env
VITE_API_URL=http://localhost:3000/api
```

**Important:** After changing `.env`, restart the dev server!

---

## 🐛 Common Issues & Solutions

### Issue 1: "Cannot find module"
**Solution:** Run `npm install` again

### Issue 2: Login doesn't work
**Solutions:**
1. Check if backend is running on port 3000
2. Check browser console for errors (F12 → Console)
3. Verify API URL in `.env`

### Issue 3: Page is blank
**Solutions:**
1. Check browser console for errors
2. Make sure `npm run dev` is running
3. Try refreshing the page (Ctrl+R)

### Issue 4: Styles look broken
**Solution:** Clear browser cache or try incognito mode

### Issue 5: File upload fails
**Solutions:**
1. Check file is .pptx format
2. Check file size < 50MB
3. Verify backend upload endpoint is working

---

## 💡 Development Tips

### 1. Hot Reload
When you save a file, the browser automatically refreshes! No need to manually reload.

### 2. Console.log is Your Friend
Add `console.log()` to see what's happening:

```javascript
console.log('Username:', username)
console.log('API Response:', response)
```

View logs in Browser → F12 → Console

### 3. React DevTools
Install React DevTools browser extension to inspect components:
- Chrome: https://chrome.google.com/webstore (search "React Developer Tools")
- Firefox: https://addons.mozilla.org/en-US/firefox/addon/react-devtools/

### 4. Check Network Requests
Browser → F12 → Network tab shows all API calls

---

## 📚 Learning Resources

### React Basics
- **Official Tutorial:** https://react.dev/learn
- **Video:** "React for Beginners" by Fireship (YouTube)
- **Docs:** https://react.dev

### JavaScript Refresher
- **Modern JS:** https://javascript.info
- **ES6 Features:** Arrow functions, destructuring, async/await

### React Router
- **Docs:** https://reactrouter.com/

### Axios (API calls)
- **Docs:** https://axios-http.com/

---

## 🎯 Next Steps (After Setup)

### Day 1: Explore the Code
1. Open `src/pages/LoginPage.jsx`
2. Read the comments - they explain everything!
3. Try changing some text and see it update
4. Experiment with the styling in `src/styles/LoginPage.css`

### Day 2: Make Your First Change
1. Add a new button to the dashboard
2. Change the color scheme in CSS
3. Add a new field to the login form

### Day 3: Connect to Backend
1. Test the login with your backend
2. Debug any API errors
3. Verify file upload works

### Day 4-7: Follow LEARNING_ROADMAP.md
See `LEARNING_ROADMAP.md` for a complete 7-day plan!

---

## 🆘 Need Help?

### Debugging Steps
1. **Read the error message** - they're helpful!
2. **Check browser console** (F12)
3. **Check terminal** where `npm run dev` is running
4. **Google the error** - Stack Overflow has answers
5. **Ask for help** - describe what you expected vs what happened

### Useful Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install a new package
npm install <package-name>
```

---

## ✅ Checklist Before You Start Coding

- [ ] Backend is running on port 3000
- [ ] `npm install` completed successfully
- [ ] `npm run dev` shows no errors
- [ ] Can see login page in browser
- [ ] Browser console shows no errors
- [ ] Read `LEARNING_ROADMAP.md`
- [ ] Code editor is open

---

## 🎉 You're Ready!

Your project is set up and ready to go. Start with the `LEARNING_ROADMAP.md` file to follow the 7-day plan.

**Remember:** Everyone starts as a beginner. Take it one step at a time, and don't be afraid to experiment!

Good luck! 🚀
