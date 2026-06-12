# Fair Internship Portal - Setup Guide

A CSR-Funded, Task-Based Internship Platform ensuring transparent, paid internships with fair reward tracking.

## Features

✅ **No Unpaid Internships** - Every internship has guaranteed stipend
✅ **Task-Based Selection** - Students selected based on task submissions, not interviews
✅ **Transparent Stipend** - Clear, upfront payment information
✅ **CSR-Supported Tagging** - Identify CSR-funded opportunities
✅ **Startup Participation** - Support for startup internships
✅ **Fair Reward Tracking** - Transparent payment status tracking

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- CORS enabled

### Frontend
- React 18 with Vite
- React Router DOM
- Axios for API calls
- Clean CSS styling

## Project Structure

```
fair-internship/
├── backend/
│   ├── models/
│   │   ├── Student.js
│   │   ├── Company.js
│   │   ├── Internship.js
│   │   └── Submission.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── internshipController.js
│   │   └── submissionController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── internship.js
│   │   └── submission.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx & Navbar.css
    │   │   ├── InternshipCard.jsx & InternshipCard.css
    │   │   ├── CSRBadge.jsx & CSRBadge.css
    │   │   └── SubmissionForm.jsx & SubmissionForm.css
    │   ├── pages/
    │   │   ├── Home.jsx & Home.css
    │   │   ├── StudentRegister.jsx
    │   │   ├── StudentLogin.jsx
    │   │   ├── StudentDashboard.jsx & StudentDashboard.css
    │   │   ├── CompanyRegister.jsx
    │   │   ├── CompanyLogin.jsx
    │   │   ├── PostInternship.jsx & PostInternship.css
    │   │   ├── CompanyDashboard.jsx & CompanyDashboard.css
    │   │   └── Auth.css
    │   ├── services/
    │   │   └── api.js
    │   ├── styles/
    │   │   └── global.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── .gitignore
    └── .env (optional for custom API URL)
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/fair-internship
   # OR use MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fair-internship
   
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   PORT=5000
   ```

5. **Start MongoDB** (if running locally):
   ```bash
   mongod
   ```

6. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Open another terminal and navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   Frontend runs on `http://localhost:3000`

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Testing the Application

### Test as a Student:

1. Go to Home → Student Registration
2. Enter test credentials:
   - Name: John Doe
   - Email: student@example.com
   - Password: password123
   - College: MIT

3. You'll be redirected to Student Dashboard
4. View available internships posted by companies
5. Click "Apply Now" to apply to an internship
6. Once you apply, submit your task by providing a GitHub/portfolio link

### Test as a Company:

1. Go to Home → Company Registration
2. Enter test credentials:
   - Company Name: Tech Startup
   - Email: company@example.com
   - Password: password123
   - Is Startup: Check if applicable
   - CSR Contributor: Check if applicable

3. You'll be redirected to Company Dashboard
4. Click "Post New Internship" to create an internship
5. Fill in details:
   - Title: Full Stack Developer
   - Description: Build web applications
   - Monthly Stipend: 5000 (REQUIRED - must be > 0)
   - Task Description: Build a Todo app with React
   - CSR Supported: Check if applicable

6. View applicants on internships
7. Review student submissions
8. Approve submissions
9. Pay rewards to students

## API Endpoints

### Authentication Routes
```
POST   /api/auth/student/register
POST   /api/auth/student/login
POST   /api/auth/company/register
POST   /api/auth/company/login
```

### Internship Routes
```
GET    /api/internship/all                 (Public)
POST   /api/internship/create              (Company only)
GET    /api/internship/company             (Company only)
POST   /api/internship/apply/:id           (Student only)
```

### Submission Routes
```
POST   /api/submission/:internshipId       (Student only)
GET    /api/submission/student/all         (Student only)
PUT    /api/submission/approve/:id         (Company only)
PUT    /api/submission/pay/:id             (Company only)
GET    /api/submission/company/all         (Company only)
```

## Key Business Rules

1. **Stipend is Mandatory** ✓
   - Cannot create internship without stipend
   - Stipend must be greater than 0

2. **Task-Based Selection** ✓
   - Students apply to internships
   - Submit task-based assignments
   - Companies review and approve

3. **Fair Reward Tracking** ✓
   - Reward amount equals stipend
   - Transparent approval → payment flow
   - Status tracking (Pending → Approved → Paid)

4. **CSR Support Tagging** ✓
   - Companies mark CSR-supported internships
   - Visible to students
   - Startup tagging for identification

5. **Role-Based Access** ✓
   - Students: Apply, submit, view status
   - Companies: Post, review, approve, pay
   - Proper authorization middleware

## Database Models

### Student
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  college: String,
  role: "student",
  timestamps
}
```

### Company
```javascript
{
  companyName: String,
  email: String (unique),
  password: String (hashed),
  isStartup: Boolean,
  csrContributor: Boolean,
  role: "company",
  timestamps
}
```

### Internship
```javascript
{
  title: String,
  description: String,
  stipend: Number (REQUIRED, >0),
  csrSupported: Boolean,
  taskDescription: String,
  companyId: ObjectId (ref: Company),
  applicants: [ObjectId] (ref: Student),
  timestamps
}
```

### Submission
```javascript
{
  studentId: ObjectId (ref: Student),
  internshipId: ObjectId (ref: Internship),
  submissionLink: String,
  rewardAmount: Number,
  rewardPaid: Boolean,
  status: "Pending" | "Approved" | "Rejected",
  timestamps
}
```

## Troubleshooting

### Backend Connection Issues
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify port 5000 is not in use

### Frontend API Errors
- Ensure backend is running on port 5000
- Check CORS is enabled in server.js
- Verify token is stored in localStorage

### Module Not Found
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
```bash
# Kill process on port
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>
```

## Production Deployment

### Backend Deployment (Heroku/Railway)
1. Remove .env from .gitignore
2. Set environment variables on platform
3. Update MONGODB_URI to Atlas
4. Deploy and note the backend URL

### Frontend Deployment (Vercel/Netlify)
1. Build: `npm run build`
2. Update API_URL in src/services/api.js
3. Deploy dist folder

## Future Enhancements

- Email verification
- Payment gateway integration
- Internship search/filter
- Student profile
- Company verification
- Review and ratings
- Certificate generation
- Dispute resolution

## Support

For issues or questions, check the README files in backend/ and frontend/ directories.

---

**Fair Internship Portal** - Making internships transparent and paid ✓
