# 🚀 Quick Start Checklist

## Before You Start
- [ ] Have Node.js installed (v14+)
- [ ] Have MongoDB installed or MongoDB Atlas account
- [ ] Have Git installed
- [ ] Open code editor and terminal

---

## ⚙️ Backend Setup (5 minutes)

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Create .env file (copy from .env.example)
# For Windows:
copy .env.example .env
# For Mac/Linux:
cp .env.example .env

# 4. Edit .env with your MongoDB details
# MONGODB_URI=mongodb://localhost:27017/fair-internship
# JWT_SECRET=any_secure_key_you_want
# PORT=5000

# 5. Start MongoDB (if running locally)
mongod

# 6. In a new terminal window, start backend
npm run dev
```

✅ **Backend running on http://localhost:5000**

---

## ⚛️ Frontend Setup (5 minutes)

```bash
# (In a new terminal)

# 1. Navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

✅ **Frontend running on http://localhost:3000**

---

## 🧪 Test the Application (10 minutes)

### Create a Student Account
1. Open browser: http://localhost:3000
2. Click "Student Register"
3. Fill in:
   - Name: John Doe
   - Email: student@test.com
   - Password: password123
   - College: MIT
4. Click Register
5. You're logged in! ✅

### Create a Company Account
1. Click Navbar "Logout"
2. Go home: http://localhost:3000
3. Click "Company Register"
4. Fill in:
   - Company Name: TechCorp
   - Email: company@test.com
   - Password: password123
   - Is Startup: Check/Uncheck as needed
   - CSR Contributor: Check if desired
5. Click Register
6. You're logged in as company! ✅

### Post an Internship (Company)
1. You're on Company Dashboard
2. Click "Post New Internship"
3. Fill in form:
   - Title: Full Stack Developer
   - Description: Build web applications
   - **Stipend: 5000** (REQUIRED - cannot be 0 or empty)
   - Task Description: Build a Todo app with React
   - CSR Supported: Check if applicable
4. Click "Post Internship"
5. Internship created! ✅

### Apply & Submit (Student)
1. Logout (click Logout button)
2. Login as student (student@test.com / password123)
3. Click "Student Dashboard"
4. In "Available Internships" tab, click "Apply Now"
5. Application submitted! ✅
6. Go to "My Submissions" tab
7. Will show application status

### Complete the Submission Flow
1. Logout and switch to Company account
2. Go to Company Dashboard
3. In "Posted Internships", see "Applicants: 1"
4. Go to "Submissions" tab
5. See student submission with status "Pending"
6. Click "Approve" button
7. Status changes to "Approved" ✅
8. Click "Pay Reward" button
9. Status shows "Paid: ✓ Yes" ✅

---

## 📁 Files Checklist

### Backend Files
- [ ] backend/server.js (main file)
- [ ] backend/.env (create from .env.example)
- [ ] backend/package.json
- [ ] backend/models/Student.js
- [ ] backend/models/Company.js
- [ ] backend/models/Internship.js
- [ ] backend/models/Submission.js
- [ ] backend/controllers/authController.js
- [ ] backend/controllers/internshipController.js
- [ ] backend/controllers/submissionController.js
- [ ] backend/routes/auth.js
- [ ] backend/routes/internship.js
- [ ] backend/routes/submission.js
- [ ] backend/middleware/auth.js

### Frontend Files
- [ ] frontend/src/App.jsx
- [ ] frontend/src/main.jsx
- [ ] frontend/index.html
- [ ] frontend/package.json
- [ ] frontend/vite.config.js
- [ ] frontend/src/services/api.js
- [ ] frontend/src/components/Navbar.jsx
- [ ] frontend/src/components/InternshipCard.jsx
- [ ] frontend/src/components/CSRBadge.jsx
- [ ] frontend/src/components/SubmissionForm.jsx
- [ ] frontend/src/pages/Home.jsx
- [ ] frontend/src/pages/StudentRegister.jsx
- [ ] frontend/src/pages/StudentLogin.jsx
- [ ] frontend/src/pages/StudentDashboard.jsx
- [ ] frontend/src/pages/CompanyRegister.jsx
- [ ] frontend/src/pages/CompanyLogin.jsx
- [ ] frontend/src/pages/CompanyDashboard.jsx
- [ ] frontend/src/pages/PostInternship.jsx

### Documentation Files
- [ ] SETUP.md (this file)
- [ ] backend/README.md
- [ ] frontend/README.md
- [ ] DOCUMENTATION.md (architecture & design)

---

## 🔧 Configuration Checklist

### MongoDB
- [ ] MongoDB installed or MongoDB Atlas account created
- [ ] Connection string added to backend/.env
- [ ] MONGODB_URI=mongodb://localhost:27017/fair-internship (or Atlas)

### Backend Environment Variables
- [ ] MONGODB_URI set
- [ ] JWT_SECRET set
- [ ] PORT set to 5000

### Frontend API
- [ ] Backend API URL: http://localhost:5000/api
- [ ] CORS enabled in backend

---

## ✅ Features Verification

### Authentication
- [ ] Student can register
- [ ] Student can login
- [ ] Company can register
- [ ] Company can login
- [ ] JWT tokens stored in localStorage
- [ ] Logout clears tokens

### Student Features
- [ ] Can view all internships
- [ ] Can see internship details
- [ ] Can see stipend in large format
- [ ] Can see CSR badge if applicable
- [ ] Can apply to internships
- [ ] Can see application status
- [ ] Can submit task link
- [ ] Can track reward payment

### Company Features
- [ ] Can post internship with stipend
- [ ] Cannot post without stipend
- [ ] Can see posted internships
- [ ] Can see list of applicants
- [ ] Can view student submissions
- [ ] Can approve submissions
- [ ] Can pay rewards
- [ ] Can see payment status

### Business Rules
- [ ] Stipend field is mandatory
- [ ] Stipend must be > 0
- [ ] Reward amount equals stipend
- [ ] Status flow: Pending → Approved → Paid
- [ ] CSR flagged internships shown
- [ ] Startup flagged companies shown

---

## 🐛 Troubleshooting

### Backend Won't Start
```
Error: connect ECONNREFUSED 127.0.0.1:27017
→ Start MongoDB: mongod

Error: Cannot find module 'express'
→ Run: npm install

Error: PORT 5000 already in use
→ Change PORT in .env or kill process on port 5000
```

### Frontend Won't Start
```
Error: ENOENT: no such file or directory
→ Ensure inside 'frontend' folder

Error: Cannot find module 'react'
→ Run: npm install

Error: Cannot connect to API
→ Ensure backend is running
→ Check API URL in src/services/api.js
```

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
→ Check MongoDB is running
→ Verify MONGODB_URI in .env
→ For Atlas, check IP whitelist and connection string
```

### Login Issues
```
Page redirects after login but doesn't load dashboard
→ Check browser DevTools for errors
→ Verify token exists in localStorage
→ Check protected routes in App.jsx

Logout button doesn't work
→ Clear browser cache
→ Try hard refresh (Ctrl+F5)
```

---

## 📊 Useful Commands

### Backend Development
```bash
cd backend
npm install              # Install dependencies
npm run dev             # Start dev server with auto-reload
npm start               # Start production server
npm test                # Run tests (if configured)
```

### Frontend Development
```bash
cd frontend
npm install             # Install dependencies
npm run dev             # Start Vite dev server
npm run build           # Build for production
npm run preview         # Preview production build
```

### Database
```bash
# MongoDB shell (if local)
mongo
show databases
use fair-internship
db.students.find()
db.companies.find()
db.internships.find()
db.submissions.find()
```

### Debugging
```bash
# View all internships via API
curl http://localhost:5000/api/internship/all

# Check MongoDB Atlas
# Go to: https://cloud.mongodb.com/

# View browser console
F12 or Cmd+Option+I

# View Network tab to see API calls
DevTools → Network tab
```

---

## 📚 Learn More

- **Backend README**: `backend/README.md`
- **Frontend README**: `frontend/README.md`
- **Full Documentation**: `DOCUMENTATION.md`
- **Setup Guide**: `SETUP.md`

---

## 🎉 Success Indicators

You'll know it's working when:
1. ✅ Backend server starts without errors
2. ✅ Frontend loads at localhost:3000
3. ✅ Can register/login as student
4. ✅ Can register/login as company
5. ✅ Company can post internship with stipend
6. ✅ Student can see and apply for internships
7. ✅ Company can review submissions
8. ✅ Company can approve and pay rewards

---

## 📞 Support

If you encounter issues:
1. Check troubleshooting section above
2. Review backend/README.md
3. Review frontend/README.md
4. Check DOCUMENTATION.md for architecture details
5. Verify all files are present in checklist above

---

**Ready to build? Start with Backend Setup above! 🚀**
