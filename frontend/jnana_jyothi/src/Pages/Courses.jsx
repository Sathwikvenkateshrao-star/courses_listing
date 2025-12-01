// src/pages/Courses.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import CourseCard from "../components/Coursecard"; // adjust path/casing to your file

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    axios.get("http://127.0.0.1:8000/api/courses/")
      .then(res => {
        setCourses(res.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Courses fetch error:", err);
        setError(err?.message || "Failed to fetch courses");
        setLoading(false);
      });
  }, []); // run once on mount

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-indigo-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-serif text-center mb-8">Our Courses</h1>

        {loading && (
          <div className="text-center text-slate-500">Loading courses...</div>
        )}

        {error && (
          <div className="text-center text-red-600">Error: {String(error)}</div>
        )}

        {!loading && !error && courses.length === 0 && (
          <div className="text-center text-slate-500">No courses available yet.</div>
        )}

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}
