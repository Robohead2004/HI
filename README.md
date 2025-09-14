# Full-Stack OAuth2 Web Application

A comprehensive web application featuring Google OAuth2 authentication, role-based access control, and personalized dashboards built with React, Node.js, Express, and MySQL.

## Features

- 🔐 **Google OAuth2 Authentication** - Secure login with Google accounts
- 👥 **Role-Based Access Control** - Different dashboards for Intern and Admin roles  
- 📊 **Personalized Dashboards** - Custom interfaces based on user roles
- 🔒 **Protected Routes** - Authentication and authorization middleware
- 📱 **Responsive Design** - Mobile-first design with TailwindCSS
- 🗄️ **MySQL Database** - Persistent user data storage
- 🚀 **Session Management** - Secure session handling with express-session

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **React Router** - Client-side routing
- **Lucide React** - Icons
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Passport.js** - Authentication middleware
- **MySQL2** - Database driver
- **Express Session** - Session management
- **CORS** - Cross-origin requests

### Database
- **MySQL** - Relational database

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MySQL** (v5.7 or higher)
- **Google Cloud Console Account** (for OAuth2 credentials)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd oauth-fullstack-app
```

### 2. Install Dependencies

Install frontend dependencies:
```bash
npm install
```

Install backend dependencies:
```bash
npm run install-backend
```

### 3. Database Setup

1. **Create MySQL Database:**
   ```sql
   CREATE DATABASE oauth_app;
   ```

2. **Run the SQL schema:**
   ```bash
   mysql -u root -p oauth_app < schema.sql
   ```

   Or manually execute the schema:
   ```sql
   USE oauth_app;
   
   CREATE TABLE IF NOT EXISTS users (
     id INT AUTO_INCREMENT PRIMARY KEY,
     google_id VARCHAR(255) UNIQUE NOT NULL,
     name VARCHAR(255) NOT NULL,
     email VARCHAR(255) NOT NULL,
     phone VARCHAR(20),
     role ENUM('Intern', 'Admin') DEFAULT 'Intern',
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   );
   
   CREATE INDEX idx_google_id ON users(google_id);
   ```

### 4. Google OAuth2 Setup

1. **Go to Google Cloud Console:**
   - Visit [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable Google+ API:**
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google+ API" and enable it

3. **Create OAuth2 Credentials:**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:5000/auth/google/callback`
   - Add authorized JavaScript origins:
     - `http://localhost:5000`
     - `http://localhost:5173`

4. **Copy Credentials:**
   - Copy the Client ID and Client Secret

### 5. Environment Configuration

1. **Backend Environment:**
   ```bash
   cd backend
   cp .env.example .env
   ```

2. **Edit backend/.env:**
   ```env
   # Google OAuth2 Configuration
   GOOGLE_CLIENT_ID=your_google_client_id_here
   GOOGLE_CLIENT_SECRET=your_google_client_secret_here
   
   # Database Configuration
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=oauth_app
   
   # Session Configuration
   SESSION_SECRET=your_very_secure_session_secret_here
   
   # Server Configuration
   PORT=5000
   CLIENT_URL=http://localhost:5173
   ```

### 6. Run the Application

1. **Start both frontend and backend:**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend development server on `http://localhost:5173`

   **Or run separately:**

   Terminal 1 (Backend):
   ```bash
   npm run dev-backend
   ```

   Terminal 2 (Frontend):
   ```bash
   npm run dev-frontend
   ```

### 7. Access the Application

Open your browser and navigate to:
- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:5000`

## Usage

1. **Sign In:** Click "Sign in with Google" on the home page
2. **Complete Profile:** After first login, fill in your phone number and select your role
3. **Dashboard Access:** Based on your role, you'll see different dashboard features:
   - **Intern Dashboard:** Learning progress, assignments, and reports
   - **Admin Dashboard:** User management, system analytics, and administrative tools
4. **Logout:** Use the logout button in the navigation to end your session

## API Endpoints

### Authentication Routes
- `GET /auth/google` - Initiate Google OAuth2 flow
- `GET /auth/google/callback` - Google OAuth2 callback
- `POST /auth/logout` - Logout user
- `GET /auth/status` - Check authentication status

### User Routes
- `POST /api/user/complete-profile` - Update user profile
- `GET /api/user/profile` - Get user profile

## Database Schema

The application uses a single `users` table with the following structure:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  google_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role ENUM('Intern', 'Admin') DEFAULT 'Intern',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Project Structure

```
oauth-fullstack-app/
├── backend/                 # Express.js backend
│   ├── config/             # Configuration files
│   │   ├── database.js     # MySQL connection
│   │   └── passport.js     # Passport configuration
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # Authentication middleware
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   └── user.js         # User routes
│   ├── package.json        # Backend dependencies
│   ├── server.js           # Express server
│   └── .env.example        # Environment variables template
├── src/                    # React frontend
│   ├── components/         # React components
│   │   ├── Navbar.tsx      # Navigation component
│   │   └── PrivateRoute.tsx # Route protection
│   ├── context/            # React Context
│   │   └── AuthContext.tsx # Authentication context
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Landing page
│   │   ├── Login.tsx       # Login page
│   │   ├── CompleteProfile.tsx # Profile completion
│   │   └── Dashboard.tsx   # Role-based dashboard
│   ├── App.tsx             # Main App component
│   └── main.tsx            # React entry point
├── schema.sql              # MySQL database schema
├── package.json            # Frontend dependencies
└── README.md               # This file
```

## Security Features

- **OAuth2 Authentication:** Secure Google sign-in
- **Session Management:** Server-side session storage
- **Route Protection:** Authentication middleware
- **CORS Configuration:** Controlled cross-origin requests
- **SQL Injection Prevention:** Parameterized queries
- **Environment Variables:** Sensitive data protection

## Development

### Adding New Features

1. **Backend:** Add routes in `/backend/routes/`
2. **Frontend:** Create components in `/src/components/` or pages in `/src/pages/`
3. **Database:** Update schema and create migrations

### Environment Variables

Make sure to never commit your `.env` file. Use `.env.example` as a template.

## Troubleshooting

### Common Issues

1. **Google OAuth Error:**
   - Verify your Google Client ID and Secret
   - Check authorized redirect URIs in Google Console
   - Ensure Google+ API is enabled

2. **Database Connection Error:**
   - Verify MySQL is running
   - Check database credentials in `.env`
   - Ensure database `oauth_app` exists

3. **CORS Errors:**
   - Verify CLIENT_URL in backend `.env`
   - Check if both servers are running

4. **Session Issues:**
   - Clear browser cookies
   - Restart the backend server
   - Check SESSION_SECRET in `.env`

## License

This project is licensed under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For issues and questions, please create an issue in the GitHub repository.