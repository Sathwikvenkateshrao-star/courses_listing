// src/components/Coursecard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function CourseCard({ course, onEnroll }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 border border-slate-100 relative">
      <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
      <p className="text-slate-600 mb-4">{course.short_desc}</p>

      <div className="flex items-center justify-between">
        <Link to={`/courses/${course.slug}`} className="text-amber-600 hover:underline">
          View Details
        </Link>

        {onEnroll ? (
          <button onClick={() => onEnroll(course)} className="bg-amber-500 text-white px-3 py-1 rounded">
            Enroll
          </button>
        ) : (
          <Link to={`/courses/${course.slug}`} className="bg-amber-500 text-white px-3 py-1 rounded">
            Enroll
          </Link>
        )}
      </div>
    </div>
  );
}
