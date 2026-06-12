# Frontend Quick Start

## Installation

```bash
cd frontend
npm install
```

## Running

```bash
# Development server with Vite
npm run dev
```

Frontend: `http://localhost:3000`

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Configuration

### API URL
Edit `src/services/api.js` to change backend URL:

```javascript
const API_URL = 'http://localhost:5000/api';
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx              - Navigation bar with logout
│   ├── InternshipCard.jsx       - Displays internship details
│   ├── CSRBadge.jsx             - CSR/Startup badges
│   └── SubmissionForm.jsx       - Submit task link
├── pages/
│   ├── Home.jsx                 - Landing page
│   ├── StudentRegister.jsx      - Student signup
│   ├── StudentLogin.jsx         - Student login
│   ├── StudentDashboard.jsx     - Student main page
│   ├── CompanyRegister.jsx      - Company signup
│   ├── CompanyLogin.jsx         - Company login
│   ├── CompanyDashboard.jsx     - Company main page
│   └── PostInternship.jsx       - Create internship form
├── services/
│   └── api.js                   - Axios API client
├── styles/
│   └── global.css               - Global styling
├── App.jsx                      - Main app/router
└── main.jsx                     - Entry point
```

## Components

### Navbar
- Navigation with branding
- User info display
- Logout button
- Responsive design

### InternshipCard
Displays:
- Title
- Company name
- Description
- **Stipend in large bold format ₹**
- CSR badge (green)
- Task description
- Apply button

### StudentDashboard
- Browse available internships
- View personal submissions
- Track reward status
- Tab switching between views

### CompanyDashboard
- Statistics (internships, applicants, submissions)
- Post new internship button
- View posted internships with applicants list
- Review submissions
- Approve/Pay buttons

## Authentication Flow

1. **Register**: Create account (student/company)
2. **Login**: Get JWT token
3. **Store**: Token in localStorage
4. **Access**: Token sent in Authorization header

```javascript
// Token is auto-added by axios interceptor
Authorization: Bearer YOUR_TOKEN
```

## Key Features

✓ React Router for navigation
✓ Axios with interceptors for API calls
✓ localStorage for token persistence
✓ Protected routes based on user role
✓ Responsive CSS design
✓ Error handling and loading states
✓ Tab switching UX

## Styling

- Minimal, clean design
- Color scheme: #2c3e50 (dark), #007bff (blue), #27ae60 (green)
- Responsive grid layout
- Mobile-first approach

## API Integration

All API calls through `src/services/api.js`:

```javascript
// Authentication
authAPI.studentRegister(data)
authAPI.studentLogin(data)
authAPI.companyRegister(data)
authAPI.companyLogin(data)

// Internships
internshipAPI.getAllInternships()
internshipAPI.createInternship(data)
internshipAPI.applyInternship(id)

// Submissions
submissionAPI.createSubmission(internshipId, data)
submissionAPI.getStudentSubmissions()
submissionAPI.approveSubmission(id)
submissionAPI.payReward(id)
```

## Troubleshooting

**Cannot Connect to Backend**
- Ensure backend is running on port 5000
- Check API_URL in src/services/api.js
- Clear browser cache

**Token Issues**
- Check localStorage in DevTools
- Logout and login again
- Verify token format in API response

**Page Not Loading**
- Check browser console for errors
- Verify all imports are correct
- Run `npm install` to ensure all deps

**Styling Issues**
- Clear browser cache
- Check CSS file imports
- Verify file paths are relative

## Building for Production

```bash
npm run build
```

Creates `dist/` folder with optimized production build.

Deploy `dist/` folder to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static hosting

## Environment Variables

Create `.env` (optional):
```
VITE_API_URL=http://localhost:5000/api
```

Then use: `import.meta.env.VITE_API_URL`
