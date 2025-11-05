# Bugema University Vocational School Website

A comprehensive web application for Bugema University Vocational School, featuring student application management, admin dashboard, and educational records management.

## 🎓 Project Overview

This is a full-stack Next.js application designed to manage the online presence and administrative operations of Bugema University Vocational School. The platform enables prospective students to apply online and provides administrators with tools to manage applications, student records, and course registrations.

## ✨ Features

### Public-Facing Website
- **Homepage**: Dynamic hero slider, about section, statistics, and featured programs
- **Student Life**: Campus life, accommodation, sports & recreation, student clubs, and photo gallery
- **Course Catalog**: 
  - Technical Courses (Certificate & Diploma levels)
    - Building Construction
    - Welding and Metal Fabrication
    - Electrical Installation
    - Electronics Technology
    - Tailoring and Fashion Design
    - Carpentry and Joinery
  - Business Courses (Certificate & Diploma levels)
    - Hotel and Institutional Catering
    - ICT
    - Hairdressing and Cosmetology
    - Beauty Therapy
    - Counseling and Guidance
    - Business Administration/Accountancy
    - Office Administration/Secretarial
    - And more...
  - Non-formal Programs

### Application System
- **Online Application Form**: Multi-step application process
  - Applicant login/registration
  - Personal information collection
  - Contact details and next of kin
  - Program and course selection
  - Application submission and tracking
- **Application Success Page**: Confirmation and next steps

### Admin Dashboard
- **Authentication**: Secure admin login with role-based access control
- **Dashboard Overview**: 
  - Total applications statistics
  - Pending, approved, and rejected counts
  - Recent applications list
- **Application Management**:
  - View all applications with search and filter
  - Detailed application review
  - Approve/reject applications
  - Add notes and comments
  - Export applications to CSV
- **Reports & Analytics**:
  - Applications by program type
  - Applications by status
  - Monthly trends
  - Course popularity analysis

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Deployment**: Vercel

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Setup Steps

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd bugema-vocational-school
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure Supabase Integration**
   - Connect your Supabase project through the v0 interface
   - Or manually add environment variables:
     \`\`\`env
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     \`\`\`

4. **Run database migrations**
   Execute the SQL scripts in order:
   \`\`\`bash
   # Run these in your Supabase SQL editor or through v0
   scripts/001_create_applications_table.sql
   scripts/002_create_admin_users_table.sql
   scripts/003_admin_policies_for_applications.sql
   \`\`\`

5. **Create an admin user**
   After running the migrations, insert an admin user in Supabase:
   \`\`\`sql
   INSERT INTO admin_users (email, role)
   VALUES ('admin@bugemauniv.ac.ug', 'admin');
   \`\`\`
   Then sign up with this email through Supabase Auth.

6. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

7. **Open the application**
   Navigate to `http://localhost:3000`

## 📊 Database Schema

### Applications Table
Stores student application data including:
- Personal information (name, DOB, gender, nationality)
- Contact details (email, phone, address)
- Next of kin information
- Program selection (program type, level, course)
- Application status (pending, approved, rejected)
- Admin notes and timestamps

### Admin Users Table
Manages administrative access:
- Email (linked to Supabase Auth)
- Role (admin, super_admin)
- Created timestamp

### Row Level Security (RLS)
- Applications: Admins can view and update all applications
- Admin Users: Only readable by authenticated admin users

## 🚀 Usage

### For Applicants
1. Visit the website homepage
2. Click "APPLY NOW" button
3. Login or create a new application
4. Fill out the personal information form
5. Select your desired program and course
6. Submit the application
7. Receive confirmation and application ID

### For Administrators
1. Navigate to `/admin/login`
2. Login with admin credentials
3. View dashboard statistics
4. Manage applications:
   - Search and filter applications
   - Review application details
   - Approve or reject applications
   - Add notes for internal tracking
5. Generate reports and export data

## 🔮 Future Features (Roadmap)

### ERMS Module - Educational Records Management System
The next phase will include a comprehensive student records management system:

#### Student Registration Module
- **Student Enrollment**:
  - Convert approved applications to student records
  - Generate student ID numbers
  - Collect additional enrollment information
  - Upload student photos and documents
  - Assign students to cohorts/classes

- **Student Profile Management**:
  - View and edit student information
  - Track student status (active, graduated, suspended)
  - Manage student documents
  - Contact information updates

#### Course Units Registration
- **Course Management**:
  - Define course units for each program
  - Set course prerequisites
  - Assign instructors to courses
  - Manage course schedules and venues

- **Student Course Registration**:
  - Semester-based registration system
  - Course unit selection by students
  - Registration approval workflow
  - Add/drop course functionality
  - Registration deadlines management

- **Academic Records**:
  - Grade entry and management
  - Transcript generation
  - GPA calculation
  - Academic progress tracking
  - Graduation requirements tracking

#### Additional ERMS Features
- **Fee Management**: Track tuition payments and balances
- **Attendance Tracking**: Monitor student attendance
- **Timetable Management**: Generate and manage class schedules
- **Reporting**: Academic reports, enrollment statistics, graduation lists
- **Student Portal**: Self-service portal for students to view grades, register courses, and check balances

## 🎨 Design System

### Colors
- **Primary**: Blue (#2b4c9f) - University brand color
- **Secondary**: Black - Text and accents
- **Accent**: Red - Highlights and CTAs
- **Neutral**: Beige (#f5f0e8), White, Grays

### Typography
- **Headings**: Geist Sans
- **Body**: Geist Sans
- **Monospace**: Geist Mono

## 📝 Project Structure

\`\`\`
bugema-vocational-school/
├── app/
│   ├── admin/              # Admin dashboard pages
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── applications/
│   │   └── reports/
│   ├── apply/              # Application pages
│   │   ├── page.tsx        # Login page
│   │   ├── personal-info/  # Application form
│   │   └── success/        # Success page
│   ├── student-life/       # Student life pages
│   │   ├── campus-life/
│   │   ├── accommodation/
│   │   ├── sports-recreation/
│   │   ├── student-clubs/
│   │   └── gallery/
│   ├── layout.tsx
│   ├── page.tsx            # Homepage
│   └── globals.css
├── components/
│   ├── admin/              # Admin components
│   ├── ui/                 # shadcn/ui components
│   ├── header.tsx
│   ├── footer.tsx
│   └── ...
├── lib/
│   └── supabase/           # Supabase client configuration
├── scripts/                # Database migration scripts
├── middleware.ts           # Auth middleware
└── README.md
\`\`\`

## 🤝 Contributing

This is a private project for Bugema University Vocational School. For contributions or issues, please contact the development team.

## 📄 License

Copyright © 2025 Bugema University Vocational School. All rights reserved.

## 📞 Contact

**Bugema University Vocational School**
- Email: info@bugemauniv.ac.ug
- Phone: +256 706 392 061
- Website: https://www.bugemauniv.ac.ug
- Address: Bugema, Luwero District, Uganda

---

**Skills For Life** 🎓
