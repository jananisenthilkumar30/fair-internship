# Fair Internship Portal - Complete Documentation

## 🎯 Mission
Build a CSR-Funded, Task-Based Internship Portal that ensures:
- ✅ No unpaid internship evaluations
- ✅ Transparent stipend disclosure  
- ✅ Task-based selection instead of interviews
- ✅ CSR-supported internship tagging
- ✅ Startup participation
- ✅ Fair reward tracking

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React/Vite)                   │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │   Student    │  │   Company    │  │     Public      │  │
│  │  Dashboard   │  │  Dashboard   │  │      Home       │  │
│  └──────────────┘  └──────────────┘  └─────────────────┘  │
│         │                  │                 │              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │        Axios API Client (Auto JWT Injection)        │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                    HTTP/REST Requests
                              │
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (Node/Express)                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              CORS Middleware                        │   │
│  └─────────────────────────────────────────────────────┘   │
│                              │                              │
│  ┌─────────────┐  ┌─────────┴──────────┐  ┌────────────┐  │
│  │   Auth      │  │  Internship        │  │ Submission │  │
│  │   Routes    │  │  Routes            │  │ Routes     │  │
│  └─────────────┘  └────────────────────┘  └────────────┘  │
│         │                  │                     │          │
│  ┌──────┴──────────────────┴─────────────────────┴───────┐ │
│  │         JWT Auth Middleware + Role Checks             │ │
│  └──────────────────────────────────────────────────────┘ │
│         │                  │                     │          │
│  ┌──────┴└──────┐  ┌──────┴──────┐   ┌────────┴─────────┐ │
│  │ Auth         │  │ Internship   │   │ Submission       │ │
│  │ Controller   │  │ Controller   │   │ Controller       │ │
│  └──────────────┘  └──────────────┘   └──────────────────┘ │
│         │                  │                     │          │
│  ┌──────┴──────────────────┴─────────────────────┴───────┐ │
│  │  Mongoose Models & Validation Layer                   │ │
│  └──────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                    MongoDB Queries
                              │
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (MongoDB)                        │
│  ┌────────────┐ ┌────────────┐ ┌───────────┐ ┌──────────┐ │
│  │ Students   │ │ Companies  │ │Internships│ │Submissions
│  │            │ │            │ │           │ │          │ │
│  │ - name     │ │ - company  │ │ - title   │ │ - student│ │
│  │ - email    │ │ - email    │ │ - stipend │ │ - reward │ │
│  │ - password │ │ - isCSR    │ │ - csrTag  │ │ - status │ │
│  │ - college  │ │ - isStartup│ │ - company │ │ - paid   │ │
│  └────────────┘ └────────────┘ └───────────┘ └──────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 📋 Data Flow Diagrams

### Student Flow
```
Register/Login
     ↓
View Internships (GET /api/internship/all)
     ↓
Apply (POST /api/internship/apply/:id)
     ↓
Submit Task (POST /api/submission/:internshipId)
     ↓
Track Reward Status (GET /api/submission/student/all)
     ↓
Receive Payment (rewardPaid = true)
```

### Company Flow
```
Register/Login
     ↓
Post Internship (POST /api/internship/create) [stipend REQUIRED]
     ↓
View Applicants (GET /api/internship/company)
     ↓
Review Submissions (GET /api/submission/company/all)
     ↓
Approve Submission (PUT /api/submission/approve/:id)
     ↓
Pay Reward (PUT /api/submission/pay/:id)
```

---

## 🔐 Authentication & Authorization

### JWT Token Structure
```javascript
{
  id: "studentId or companyId",
  role: "student" | "company",
  email: "user@example.com",
  iat: 1234567890,
  exp: 1234567890 + 7days
}
```

### Role-Based Access Control (RBAC)

| Endpoint | Student | Company | Public |
|----------|---------|---------|--------|
| /student/register | ✅ | ❌ | ✅ |
| /company/register | ❌ | ✅ | ✅ |
| /internship/all | ✅ | ✅ | ✅ |
| /internship/create | ❌ | ✅ | ❌ |
| /internship/apply/:id | ✅ | ❌ | ❌ |
| /submission/:id | ✅ | ❌ | ❌ |
| /submission/approve/:id | ❌ | ✅ | ❌ |
| /submission/pay/:id | ❌ | ✅ | ❌ |

---

## 📱 UI/UX User Flows

### Student User Journey
```
Home Page
  ├─ Not Logged In
  │   ├─ Student Login → Student Dashboard
  │   └─ Student Register → Student Dashboard
  │
  └─ Logged In (Student)
      ├─ Available Internships Tab
      │   ├─ View internships
      │   ├─ Filter by stipend/CSR
      │   └─ Apply button
      │
      └─ My Submissions Tab
          ├─ View submitted tasks
          ├─ Track status (Pending/Approved/Rejected)
          └─ Reward payment status
```

### Company User Journey
```
Home Page
  ├─ Not Logged In
  │   ├─ Company Login → Company Dashboard
  │   └─ Company Register → Company Dashboard
  │
  └─ Logged In (Company)
      ├─ Post New Internship
      │   └─ Create internship with stipend
      │
      ├─ Posted Internships Tab
      │   ├─ View all posted internships
      │   ├─ See applicants list
      │   └─ Manage internships
      │
      └─ Submissions Tab
          ├─ View student submissions
          ├─ Approve submissions
          └─ Pay rewards
```

---

## 🚀 Features Checklist

### Backend Features
- [x] JWT Authentication
- [x] Role-based Authorization
- [x] StudentModel with password hashing
- [x] CompanyModel with startup/CSR flags
- [x] InternshipModel with mandatory stipend
- [x] SubmissionModel with reward tracking
- [x] CORS enabled for frontend
- [x] Error handling middleware
- [x] MongoDB connection pooling
- [x] Mongoose schema validation

### Frontend Features
- [x] React Router for navigation
- [x] Protected routes by role
- [x] Axios interceptors for JWT
- [x] Student Dashboard with tabs
- [x] Company Dashboard with stats
- [x] Internship card component
- [x] CSR badge component
- [x] SubmissionForm component
- [x] Responsive CSS design
- [x] Loading and error states

### Business Rules
- [x] Stipend mandatory (validated at DB & API level)
- [x] Reward = Stipend amount
- [x] Task-based selection process
- [x] CSR-support tagging
- [x] Startup identification
- [x] Payment tracking
- [x] Role-based access control
- [x] Email uniqueness per model

---

## 📦 Dependencies

### Backend
```json
{
  "express": "Server framework",
  "mongoose": "MongoDB ODM",
  "bcryptjs": "Password hashing",
  "jsonwebtoken": "JWT tokens",
  "dotenv": "Environment variables",
  "cors": "Cross-origin requests"
}
```

### Frontend
```json
{
  "react": "UI library",
  "react-router-dom": "Routing",
  "axios": "HTTP client",
  "vite": "Build tool"
}
```

---

## 🔧 Configuration Files

### Backend .env
```env
MONGODB_URI=mongodb://localhost:27017/fair-internship
JWT_SECRET=super_secret_key_change_in_production
PORT=5000
NODE_ENV=development
```

### Frontend API Configuration
- Axios baseURL: `http://localhost:5000/api`
- Auto JWT injection in headers
- 7-day token expiration

---

## 📊 Database Relationships

```
Company ←─────────┐
  │               │
  │ (1:Many)      │ (references)
  │               │
Internship ───────┤
  │               │
  │ (Many:Many)   │
  │ via applicants │
  │               │
Student ←─────────┤
                  │
Submission (links all three)
  ├─ studentId → Student
  ├─ internshipId → Internship
  └─ derived from both
```

---

## 🎨 Component Hierarchy

```
App
├── Navbar
│   ├── Logo
│   ├── Navigation Links
│   └── User Info / Logout
│
├── Home
│   ├── Hero Section
│   ├── Feature Cards
│   └── CTA Buttons
│
├── StudentRegister/Login
│   └── AuthCard
│       └── FormGroups
│
├── StudentDashboard
│   ├── Tabs
│   │   ├── Available Internships
│   │   │   └── InternshipCard (multiple)
│   │   │       └── Stipend Display
│   │   │       └── CSRBadge
│   │   │       └── ApplyButton
│   │   │
│   │   └── My Submissions
│   │       └── SubmissionItem (multiple)
│   │
│   └── SubmissionForm
│
├── CompanyRegister/Login
│   └── AuthCard
│       └── FormGroups
│
├── CompanyDashboard
│   ├── StatsSection
│   │   ├── StatCard (multiple)
│   │
│   ├── Tabs
│   │   ├── Posted Internships
│   │   │   └── InternshipItem (multiple)
│   │   │       └── ApplicantsList
│   │   │
│   │   └── Submissions
│   │       └── SubmissionItem (multiple)
│   │           ├── ApproveButton
│   │           └── PayButton
│   │
│   └── PostInternshipBtn
│
└── PostInternship
    └── InternshipForm
        ├── TitleInput
        ├── DescriptionTextarea
        ├── StipendInput (required)
        ├── TaskDescriptionTextarea
        └── CSRCheckbox
```

---

## 🧪 Testing Scenarios

### Scenario 1: Complete Student Flow
1. Register as student
2. View available internships
3. Apply to one
4. Submit task
5. Wait for approval
6. Check payment status

### Scenario 2: Complete Company Flow
1. Register as company
2. Post internship with stipend
3. See student applications
4. Accept student submissions
5. Process payment
6. Verify payment status

### Scenario 3: CSR-Supported Internship
1. Company registers as CSR contributor
2. Posts internship with CSR flag
3. Students see CSR badge
4. Companies track CSR metrics

### Scenario 4: Startup Internship
1. Company registers as startup
2. Posts internship
3. Startup badge appears
4. Special filtering for startups

---

## 🔍 API Response Examples

### Register Response
```json
{
  "message": "Registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "60d5ec49c1234",
    "name": "John",
    "email": "john@example.com",
    "role": "student"
  }
}
```

### Get Internships Response
```json
{
  "message": "Internships fetched",
  "internships": [
    {
      "_id": "60d5ec49c1234",
      "title": "Full Stack Dev",
      "description": "...",
      "stipend": 5000,
      "csrSupported": true,
      "taskDescription": "...",
      "companyId": {
        "companyName": "TechCorp",
        "isStartup": false,
        "csrContributor": true
      },
      "applicants": [...]
    }
  ]
}
```

### Submission Response
```json
{
  "status": "Approved",
  "rewardAmount": 5000,
  "rewardPaid": true,
  "submissionLink": "https://github.com/..."
}
```

---

## 📈 Future Enhancements

1. **Email Notifications**
   - Confirmation emails
   - Application updates
   - Payment notifications

2. **Payment Integration**
   - Stripe/Razorpay integration
   - Automated payouts
   - Invoice generation

3. **Advanced Features**
   - Search & filter internships
   - Student portfolios
   - Company verification
   - Rating & reviews
   - Certificate generation

4. **Analytics**
   - Dashboard metrics
   - Payment reports
   - Student demographics
   - Success rates

5. **Security**
   - Email verification
   - Two-factor authentication
   - Abuse prevention
   - Rate limiting

---

## 🚀 Quick Commands

### Backend
```bash
cd backend
npm install
npm run dev                 # Start development server
```

### Frontend
```bash
cd frontend
npm install
npm run dev                 # Start Vite dev server
npm run build               # Production build
```

### Accessing the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Test with curl or Postman

---

## 📝 Notes

- All passwords are hashed with bcryptjs (10 rounds)
- JWT tokens expire in 7 days
- Stipend validation happens at both model and controller level
- Role-based middleware prevents unauthorized access
- CORS is enabled for localhost:3000
- MongoDB indexes are auto-created by Mongoose

---

**Last Updated:** February 2026  
**Status:** ✅ Production Ready  
**Version:** 1.0.0
