import React, { useEffect, useState } from "react";
import { fetchCourses } from "../api/api";
import CourseCard from "./Coursecard";

export default function CoursesSection({onEnroll}){
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses().then(res => {
      setCourses(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if(loading) return <div className="text-center py-10">Loading courses...</div>;

  return (
    <section className="py-12">
      <h2 className="text-2xl font-semibold mb-6">Courses</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {courses.map(c => <CourseCard key={c.id} course={c} onEnroll={onEnroll} />)}
      </div>
    </section>
  );
}
