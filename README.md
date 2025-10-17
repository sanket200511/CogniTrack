# CogniTrack - Facial Recognition Attendance System

A modern **React-based** project utilizing the latest frontend technologies and tools for building a reliable, responsive facial recognition attendance tracking application.

## 🌟 Application Goal: Fully Functional & Free

This project is built with an emphasis on using **free and open-source technologies** to minimize operational costs. It is structured for easy integration with Serverless Backend-as-a-Service (BaaS) platforms like Supabase or Firebase, leveraging their generous free tiers for real-world functionality (Authentication, Database, Storage).

## 🚀 Features

- **Frontend & UX**
    - **Fully Functional Login/Logout:** Implemented a complete authentication flow using React Context and a mock API layer for immediate use, easily swappable with a real BaaS.
    - **Comprehensive Settings Panel:** A dedicated page for managing general application preferences and critical facial recognition parameters (e.g., confidence threshold, timezone).
    - **React 18** - React version with improved rendering and concurrent features
    - **Vite** - Lightning-fast build tool and development server
    - **TailwindCSS** - Utility-first CSS framework with extensive customization
    - **React Router v6** - Declarative routing for React applications

- **Attendance Management**
    - **Live Capture:** Real-time facial recognition simulation for attendance marking.
    - **Session Management:** Create, monitor, and control scheduled attendance sessions.
    - **Photo Management:** Upload and manage reference images with quality analysis.
    - **Detailed Records:** View and filter comprehensive attendance history.
    - **Reporting & Analytics:** Generate custom reports, view trends, and monitor system performance.

- **Technical Stack**
    - **State Management:** Redux Toolkit is prepared for complex state needs.
    - **Data Visualization** - Integrated D3.js and Recharts for powerful data visualization
    - **Form Management** - React Hook Form for efficient form handling
    - **Animation** - Framer Motion for smooth UI animations
    - **Testing** - Jest and React Testing Library setup

## 📋 Prerequisites

- Node.js (v14.x or higher)
- npm or yarn

## 🛠️ Installation

1. Install dependencies:
   ```bash
   npm install
   # or
   yarn install

npm start
# or
yarn start
Initial Login Credentials (Mock) For immediate access, use the mocked credentials: Username: admin Password: password

📁 Project Structure
cognitrack/
├── public/             # Static assets
├── src/
│   ├── components/     # Reusable UI components
│   ├── contexts/       # React Contexts (e.g., AuthContext)
│   ├── pages/          # Page components (Login, Settings, Dashboard, etc.)
│   ├── services/       # Mock API layer for persistence (localStorage)
│   ├── styles/         # Global styles and Tailwind configuration
│   ├── App.jsx         # Main application component
│   ├── Routes.jsx      # Application routes with Authentication Guard
│   └── index.jsx       # Application entry point
├── .env                # Environment variables
├── index.html          # HTML template
├── package.json        # Project dependencies and scripts
├── tailwind.config.js  # Tailwind CSS configuration
└── vite.config.js      # Vite configuration
🎨 Styling
This project uses Tailwind CSS for styling. The configuration includes:

Forms plugin for form styling

Typography plugin for text styling

Aspect ratio plugin for responsive elements

Container queries for component-specific responsive design

Fluid typography for responsive text

Animation utilities

📱 Responsive Design
The app is built with responsive design using Tailwind CSS breakpoints.

📦 Deployment
Build the application for production:

Bash

npm run build
🙏 Acknowledgments
Made with ❤️ by Sanket Kurve

Powered by React and Vite

Styled with Tailwind CSS