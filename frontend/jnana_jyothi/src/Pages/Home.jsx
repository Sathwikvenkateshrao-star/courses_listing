// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import Hero from "../components/hero";
import EnrollModal from "../components/EnrollModal";
import { Link } from "react-router-dom";

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  // modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/courses/")
      .then(res => setCourses(res.data))
      .catch(err => console.error("Error fetching courses:", err));

    axios.get("http://127.0.0.1:8000/api/testimonials/")
      .then(res => setTestimonials(res.data))
      .catch(err => console.error("Error fetching testimonials:", err));
  }, []);

  // open modal for a specific course
  const openEnrollFor = (course) => {
    setSelectedCourse(course);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-indigo-50 text-slate-800 font-sans">
      <Hero />

      {/* ---------- Courses Section ---------- */}
      <section id="courses" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-slate-900">
          Our Courses
        </h2>

        {courses.length === 0 ? (
          <p className="text-center text-slate-500">Courses will be available soon...</p>
        ) : (
          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-10">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl border border-slate-100 transition p-6 relative"
              >
                <h3 className="text-xl font-semibold mb-3 text-slate-800">
                  {course.title}
                </h3>
                <p className="text-slate-600 mb-3 text-sm">{course.short_desc}</p>
                
                {/* Price and Level */}
                <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-100">
                  <div>
                    <p className="text-sm text-slate-500">Price</p>
                    <p className="text-lg font-bold text-amber-600">₹{course.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500">Level</p>
                    <p className="text-sm font-semibold text-slate-700">{course.levels}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <Link to={`/courses/${course.slug}`} className="text-amber-600 hover:underline font-medium">
                    View Details
                  </Link>

                  {/* Enroll button now triggers modal */}
                  <button
                    onClick={() => openEnrollFor(course)}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
                  >
                    Enroll
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ---------- Testimonials Section ---------- */}
      <section className="bg-white py-20 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-slate-900">
            What Our Students Say
          </h2>

          {testimonials.length === 0 ? (
            <p className="text-center text-slate-500">No testimonials yet...</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-slate-50 p-8 rounded-2xl shadow-sm border border-slate-100"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-lg mr-4">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800">{t.name}</h4>
                      <p className="text-amber-600 text-sm">{t.rating} ★</p>
                    </div>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Enroll modal reused from CourseDetail — opens when modalOpen true */}
      <EnrollModal open={modalOpen} onClose={() => setModalOpen(false)} course={selectedCourse} />
    </div>
  );
}
