// src/pages/CourseDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import EnrollModal from "../components/EnrollModal";

export default function CourseDetail() {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://127.0.0.1:8000/api/courses/${slug}/`)
      .then((res) => {
        setCourse(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching course:", err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Loading course details...
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center text-slate-600">
        <p>Course not found.</p>
        <Link to="/courses" className="text-amber-600 underline mt-2">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-indigo-50 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
        <h1 className="text-4xl font-serif text-slate-900 mb-4">{course.title}</h1>
        <p className="text-slate-600 mb-6">{course.short_desc}</p>

        {/* Course Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 pb-8 border-b border-slate-200">
          {course.price && (
            <div>
              <p className="text-sm text-slate-500 font-semibold">Price</p>
              <p className="text-2xl font-bold text-amber-600">₹{course.price}</p>
            </div>
          )}
          {course.levels && (
            <div>
              <p className="text-sm text-slate-500 font-semibold">Level</p>
              <p className="text-lg text-slate-700">{course.levels}</p>
            </div>
          )}
          {course.created_at && (
            <div>
              <p className="text-sm text-slate-500 font-semibold">Created</p>
              <p className="text-lg text-slate-700">{new Date(course.created_at).toLocaleDateString()}</p>
            </div>
          )}
        </div>

        {course.long_desc && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Description</h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">
              {course.long_desc}
            </p>
          </div>
        )}

        <div className="flex justify-between items-center">
          <Link
            to="/courses"
            className="text-amber-600 hover:underline font-medium"
          >
            ← Back to Courses
          </Link>

          <button
            onClick={() => setModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg shadow"
          >
            Enroll Now
          </button>
        </div>
      </div>

      {/* Enrollment modal */}
      <EnrollModal open={modalOpen} onClose={() => setModalOpen(false)} course={course} />
    </div>
  );
}
