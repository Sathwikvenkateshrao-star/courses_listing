import React from "react";
import { Routes, Route, Link } from "react-router-dom"; // note: no BrowserRouter here
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./Pages/Home";
import Courses from "./Pages/Courses";
import CourseDetail from "./Pages/CourseDetail";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

function AppContent() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">Jnana Jyothi Academy</Link>
          <nav className="space-x-4 flex items-center">
            <Link to="/courses" className="hover:underline">Courses</Link>
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
            {isAuthenticated ? (
              <>
                <span className="text-slate-600">Welcome, {user?.first_name || user?.username}</span>
                <button
                  onClick={logout}
                  className="text-amber-600 hover:underline"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:underline">Login</Link>
                <Link to="/register" className="bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600">
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-grow pb-8">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
