# TaskFlow - Project-Based Task Management System

A collaborative task management application with project-based organization and secure key-based access control.

**Lovable Project URL**: https://lovable.dev/projects/18864e6d-1b1f-4a84-85c4-ef10620f9b09

## 🌟 Features

### 🔐 Authentication & Security
- **Clerk Authentication**: Secure email/password and Google sign-in
- **Key-Based Access**: Each project protected by a unique access key
- **Sign-in Enforcement**: Access control for project viewing and modification

### 📂 Project Management
- **Public Project Listing**: Browse all projects without login
- **Project Dashboard**: Manage multiple projects with progress tracking
- **CRUD Operations**: Create, read, update, and delete projects
- **Project Key System**: Auto-generate or manually set access keys
- **Project Statistics**: Real-time task completion progress

### ✅ Task Management
- **Organized by Project**: Tasks grouped within specific projects
- **Task Status Tracking**: Pending, In Progress, Completed
- **Priority Levels**: Low, Medium, High priority assignments
- **Due Dates**: Set and track task deadlines
- **Task Filtering**: Filter by status, priority, or search
- **Task Statistics**: Visual progress indicators

## 🚀 Tech Stack

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn-ui components
- **State Management**: Zustand
- **Routing**: React Router v6
- **Authentication**: Clerk
- **Storage**: LocalStorage (current), ready for backend migration
- **Form Handling**: React Hook Form + Zod validation
- **UI Components**: Radix UI primitives

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn-ui components
│   ├── AddTaskForm.tsx  # Task creation/edit form
│   ├── TaskCard.tsx     # Individual task display
│   ├── TaskFilter.tsx   # Task filtering controls
│   └── Navbar.tsx       # Navigation header
├── pages/
│   ├── Landing.tsx          # Public project listing + auth
│   ├── ProjectDashboard.tsx # User's project overview
│   ├── Dashboard.tsx        # Project-specific task view
│   └── Settings.tsx         # User settings
├── store/
│   ├── projectStore.ts  # Project state management
│   └── taskStore.ts     # Task state management
├── hooks/               # Custom React hooks
└── lib/
    └── utils.ts         # Helper functions
```

## 🔄 Application Flow

1. **Landing Page** (`/`)
   - Browse all public projects
   - Click project → Enter access key dialog
   - Sign-in enforcement before project access

2. **Authentication** (Clerk)
   - Sign in/Sign up required for access
   - Persistent session management

3. **Project Dashboard** (`/projects`)
   - View all projects with statistics
   - Create new projects with access keys
   - Delete existing projects
   - Navigate to specific project

4. **Project Task View** (`/project/:projectId`)
   - View project-specific tasks
   - Add, edit, delete tasks
   - Filter and search tasks
   - Track progress statistics
   - Back to projects navigation

## 🛠️ Development Setup

### Prerequisites
- Node.js & npm ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd taskflow

# Install dependencies
npm i

# Start development server
npm run dev
```

### Environment Variables
Create a `.env` file based on `.env.example` and add your Clerk credentials:

```
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_key_here
```

## 🎨 Editing the Code

### Option 1: Use Lovable (Recommended)
Simply visit the [Lovable Project](https://lovable.dev/projects/18864e6d-1b1f-4a84-85c4-ef10620f9b09) and start prompting. Changes are automatically committed to the repo.

### Option 2: Local Development
Clone the repo and push changes. All pushed changes sync with Lovable.

### Option 3: GitHub Web Editor
Navigate to files and click the "Edit" button (pencil icon) to make changes directly.

### Option 4: GitHub Codespaces
Launch a cloud development environment directly from GitHub.

## 🚀 Deployment

### Deploy via Lovable
1. Open your [Lovable Project](https://lovable.dev/projects/18864e6d-1b1f-4a84-85c4-ef10620f9b09)
2. Click **Share → Publish**
3. Your app will be deployed instantly

### Custom Domain
Connect a custom domain in **Project > Settings > Domains**.

[Learn more about custom domains](https://docs.lovable.dev/features/custom-domain#custom-domain)

## 🗂️ Data Architecture

### Project Schema
```typescript
{
  id: string;           // Unique project identifier
  name: string;         // Project name
  description: string;  // Project description
  createdAt: string;    // ISO timestamp
  userId: string;       // Creator's user ID
  key: string;          // Access key for project
}
```

### Task Schema
```typescript
{
  id: string;           // Unique task identifier
  projectId: string;    // Associated project
  title: string;        // Task title
  description: string;  // Task details
  status: 'Pending' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;      // ISO timestamp
  userId: string;       // Task owner
  createdAt: string;    // ISO timestamp
}
```

## 🔮 Future Enhancements

- [ ] Backend integration (Lovable Cloud/Supabase)
- [ ] Real-time collaboration
- [ ] Task comments and attachments
- [ ] Email notifications
- [ ] Advanced analytics dashboard
- [ ] Team member management
- [ ] Export functionality (CSV, PDF)

## 📚 Resources

- [Lovable Documentation](https://docs.lovable.dev/)
- [Project Dashboard](https://lovable.dev/projects/18864e6d-1b1f-4a84-85c4-ef10620f9b09)
- [Clerk Documentation](https://clerk.com/docs)
- [shadcn-ui Components](https://ui.shadcn.com/)

## 📄 License

This project was built with [Lovable](https://lovable.dev)
