# SecureTodo - Enterprise-Grade Task Management Application

A production-ready, full-stack todo application built with security-first principles, featuring comprehensive authentication, authorization, and data protection measures.

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization**
  - Secure user registration with input validation
  - JWT-based authentication with refresh token flow
  - HTTP-only secure cookies for session management
  - Automatic token refresh and logout handling

- **Task Management**
  - Complete CRUD operations for tasks
  - Real-time task status updates
  - Search and filter functionality
  - User-specific data isolation

### Security Measures Implemented

1. **Input Validation & Sanitization**
   - Backend validation using express-validator
   - Frontend form validation with real-time feedback
   - SQL injection prevention through parameterized queries
   - XSS protection with input sanitization

2. **Authentication Security**
   - Password hashing with bcrypt (cost factor 12)
   - JWT tokens with short expiration (15 minutes)
   - Refresh tokens with longer expiration (7 days)
   - Secure cookie configuration (HttpOnly, Secure, SameSite)

3. **Authorization & Data Protection**
   - Row Level Security (RLS) in PostgreSQL
   - User-specific data access policies
   - Server-side authorization checks
   - Proper error handling without data leakage

4. **Rate Limiting & DDoS Protection**
   - Authentication endpoint rate limiting (5 attempts/15 min)
   - General API rate limiting (100 requests/15 min)
   - IP-based request tracking

5. **Security Headers & HTTPS**
   - Helmet.js for security headers
   - Content Security Policy (CSP)
   - HSTS headers for HTTPS enforcement
   - CORS configuration for trusted origins

6. **Logging & Monitoring**
   - Structured logging with Winston
   - Security event logging (failed logins, suspicious activity)
   - Request/response logging for audit trails
   - Error tracking without sensitive data exposure

7. **Database Security**
   - PostgreSQL with least privilege access
   - Encrypted connections (TLS)
   - Regular security updates and patches
   - Backup and recovery procedures

8. **Additional Security Measures**
   - Environment variable protection
   - Dependency vulnerability scanning
   - Session management best practices
   - CSRF protection mechanisms

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with Supabase
- **Authentication**: JWT with refresh tokens
- **Security**: Helmet, bcrypt, express-rate-limit
- **Validation**: express-validator
- **Logging**: Winston

### Frontend
- **Framework**: React with TypeScript
- **Routing**: React Router
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios with interceptors
- **Icons**: Lucide React

### Development & Deployment
- **Build Tool**: Vite
- **Package Manager**: npm
- **Environment**: Development and Production configs

## 📋 Prerequisites

Before running this application, ensure you have:

- Node.js (v18 or higher)
- npm or yarn package manager
- Supabase account and project
- Environment variables configured

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd secure-todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   
   Update the `.env` file with your Supabase credentials:
   ```env
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
   NODE_ENV=development
   PORT=3001
   ```

4. **Set up Database**
   
   The application will automatically create the necessary tables and policies when connected to Supabase. Make sure to:
   - Create a new Supabase project
   - Enable Row Level Security
   - Run the migration file in the Supabase SQL editor

5. **Start the Development Server**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 3001) and frontend development server (port 5173).

## 🚦 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Token refresh
- `POST /api/auth/logout` - User logout

### Tasks
- `GET /api/tasks` - Get user's tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Health Check
- `GET /api/health` - Application health status

## 🔒 Security Testing

### Implemented Security Tests

1. **Authentication Testing**
   - Invalid credentials handling
   - Token expiration and refresh
   - Session management validation

2. **Authorization Testing**
   - User data isolation
   - Unauthorized access prevention
   - Role-based access control

3. **Input Validation Testing**
   - SQL injection prevention
   - XSS attack mitigation
   - CSRF protection

4. **Rate Limiting Testing**
   - Brute force attack prevention
   - API abuse protection

### Security Checklist

- [x] Password hashing with bcrypt (cost ≥ 12)
- [x] JWT implementation with refresh tokens
- [x] Input validation on frontend and backend
- [x] SQL injection prevention
- [x] XSS protection
- [x] CSRF protection
- [x] Rate limiting for authentication
- [x] Secure HTTP headers
- [x] HTTPS/TLS enforcement
- [x] Row Level Security (RLS)
- [x] Proper error handling
- [x] Security logging and monitoring

## 🚀 Production Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Use strong, unique JWT secrets
3. Configure proper CORS origins
4. Enable HTTPS/TLS
5. Set up monitoring and logging
6. Configure backup and recovery

### Security Hardening
1. Regular security audits
2. Dependency vulnerability scanning
3. Database security reviews
4. SSL certificate management
5. Firewall configuration
6. Regular backups

## 📊 Performance Considerations

- Database indexing for optimal query performance
- Connection pooling for database efficiency
- Caching strategies for frequently accessed data
- CDN integration for static assets
- Load balancing for high availability

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Follow security coding practices
4. Add comprehensive tests
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For questions, issues, or security concerns, please create an issue in the repository or contact the development team.

---

**Security Note**: This application implements enterprise-grade security measures. Always keep dependencies updated, regularly audit for vulnerabilities, and follow security best practices in production environments.