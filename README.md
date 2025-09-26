
# ProjX Platform

A modern, professional React-based platform for open-source collaboration, featuring a Nepali-inspired UI/UX, role-based registration, and a world-class authentication experience.


## 🚀 Features

- **Professional Nepali Theme**: Modern, minimal UI with custom SVG illustrations inspired by Nepali culture (mountains, mandala, temples, prayer flags)
- **Role-Based Registration**: Users can register as Developer, Contributor, or both, with clear role selection and tagging
- **About Us & Vision Pages**: Dedicated, professional pages explaining the platform's mission, roles, and values
- **Authentication UI/UX**: Best-in-class login and registration experience, fully responsive and visually stunning
- **React 18** - Latest React with concurrent features
- **Vite** - Lightning-fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Smooth UI animations
- **Testing** - Jest and React Testing Library

## 📋 Prerequisites

- Node.js (v14.x or higher)
- npm or yarn

## 🛠️ Installation

1. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```
   
2. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```


## 📁 Project Structure

```
projx/
├── public/             # Static assets (including Nepali SVGs)
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components (About Us, Vision, Authentication, etc.)
│   ├── styles/         # Global styles and Tailwind configuration
│   ├── App.jsx         # Main application component
│   ├── Routes.jsx      # Application routes
│   └── index.jsx       # Application entry point
├── .env                # Environment variables
├── index.html          # HTML template
├── package.json        # Project dependencies and scripts
├── tailwind.config.js  # Tailwind CSS configuration
└── vite.config.mjs     # Vite configuration
```


## 🧩 Adding Routes

To add new routes (e.g., for new roles or pages), update the `Routes.jsx` file. Example:

```jsx
import { Route, Routes } from "react-router-dom";
import LandingPage from "pages/landing-page";
import AboutUs from "pages/about-us";
import Vision from "pages/vision";
// ...

<Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/about-us" element={<AboutUs />} />
  <Route path="/vision" element={<Vision />} />
  {/* Add more routes as needed */}
</Routes>
```


## 🎨 Styling & Theme

This project uses Tailwind CSS for styling, with custom configuration for Nepali-inspired colors, gradients, and UI elements. The authentication and landing pages feature:
- Mandala, mountain, and temple SVGs
- Soft gradients and modern card layouts
- Responsive, accessible design


## 📱 Responsive Design

The app is fully responsive and mobile-friendly, with all forms, illustrations, and navigation adapting to any device.



## 📦 Deployment

Build the application for production:

```bash
npm run build
```

Inspired by the beauty of Nepal 🇳🇵 && Open-Source Community,
