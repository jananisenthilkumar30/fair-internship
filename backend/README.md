# Backend Quick Start

## Installation

```bash
cd backend
npm install
```

## Environment Setup

Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/fair-internship
JWT_SECRET=your_secret_key_here
PORT=5000
```

## Running

```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Server: `http://localhost:5000`

## API Testing

### Test Student Registration
```bash
curl -X POST http://localhost:5000/api/auth/student/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "college": "MIT"
  }'
```

### Test Company Registration
```bash
curl -X POST http://localhost:5000/api/auth/company/register \
  -H "Content-Type: application/json" \
  -d '{
    "companyName": "TechCorp",
    "email": "tech@example.com",
    "password": "password123",
    "isStartup": false,
    "csrContributor": true
  }'
```

### Create Internship (Company only)
```bash
curl -X POST http://localhost:5000/api/internship/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Full Stack Developer",
    "description": "Build web applications",
    "stipend": 5000,
    "csrSupported": true,
    "taskDescription": "Build a Todo app"
  }'
```

### Get All Internships
```bash
curl http://localhost:5000/api/internship/all
```

## Database Models

All models use timestamps (createdAt, updatedAt).

### Validation Rules
- **Stipend**: Required, must be > 0
- **Email**: Unique, lowercase
- **Password**: Hashed with bcryptjs (10 rounds)
- **Role**: Auto-assigned (student/company)

## Middleware

- `authMiddleware`: Verifies JWT token
- `roleMiddleware(role)`: Checks user role

## Key Features

✓ JWT Authentication (7-day expiration)
✓ Password hashing with bcryptjs
✓ CORS enabled
✓ MongoDB with Mongoose ODM
✓ Role-based access control
✓ Error handling

## Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env

**Port 5000 Already in Use**
- Change PORT in .env
- Or kill process: `netstat -ano | findstr :5000`

**Module Not Found**
- Run: `npm install`
- Clear cache: `npm cache clean --force`
