# Role-Based Authentication Frontend

A modern React frontend application built with TypeScript, Tailwind CSS, and Ant Design for the role-based authentication system.

## Features

- 🔐 **Authentication & Authorization**
  - User login and registration
  - JWT token-based authentication
  - Role-based access control (Admin, Moderator, User)
  - Protected routes and components

- 🎨 **Modern UI/UX**
  - Responsive design with Tailwind CSS
  - Ant Design component library
  - Beautiful gradient backgrounds
  - Intuitive navigation

- 👥 **User Management** (Admin/Moderator)
  - View all users
  - Create new users
  - Edit user information
  - Assign/remove roles
  - Delete users

- 🛡️ **Role Management** (Admin only)
  - Create custom roles
  - Edit role descriptions
  - Delete roles
  - Role-based permissions

- 📊 **Dashboard**
  - User statistics
  - Account information
  - Quick actions based on role
  - System status

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Ant Design** for UI components
- **React Router** for navigation
- **Axios** for API communication
- **Context API** for state management

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Backend API running on http://localhost:3000

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update the API URL in `.env` if needed:
```env
VITE_API_URL=http://localhost:3000
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Layout components (Header, Sidebar, etc.)
│   └── ProtectedRoute.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── hooks/              # Custom hooks
│   └── useAuth.ts
├── pages/              # Page components
│   ├── admin/          # Admin-specific pages
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   └── Profile.tsx
├── services/           # API services
│   └── api.ts
├── types/              # TypeScript type definitions
│   └── auth.ts
├── App.tsx
└── main.tsx
```

## Role Permissions

### Admin
- Full access to all features
- User management (CRUD)
- Role management (CRUD)
- System administration

### Moderator
- View user information
- Limited administrative access
- Cannot manage roles

### User
- View own profile
- Update own information
- Basic dashboard access

## API Integration

The frontend communicates with the NestJS backend API. Make sure the backend is running and accessible at the configured URL.

### Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:3000)

## Deployment

1. Build the application:
```bash
npm run build
```

2. The `dist` folder contains the production build
3. Deploy the contents to your web server

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.