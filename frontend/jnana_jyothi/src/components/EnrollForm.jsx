import React, { useState } from "react";
import { postEnrollment } from "../api/api";

export default function EnrollForm({initialCourse, onSuccess}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const courseId = initialCourse?.id ?? null;

  const submit = async () => {
    if(!name || !contact || !courseId) {
      alert("Please enter name, contact and select a course.");
      return;
    }
    setLoading(true);
    try {
      await postEnrollment({ course: courseId, name, email_or_whatsapp: contact, notes });
      setLoading(false);
      setName(""); setContact(""); setNotes("");
      if(onSuccess) onSuccess();
      alert("Enrollment received — we'll contact you soon.");
    } catch(e) {
      setLoading(false);
      alert("Failed to submit. Check console.");
      console.error(e);
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow-sm max-w-md">
      <h3 className="text-lg font-semibold mb-2">Enroll {initialCourse?.title || ""}</h3>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" className="w-full p-3 border rounded mb-2" />
      <input value={contact} onChange={e=>setContact(e.target.value)} placeholder="Email or WhatsApp" className="w-full p-3 border rounded mb-2" />
      <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Notes (optional)" className="w-full p-3 border rounded mb-2" />
      <div className="flex justify-end">
        <button onClick={submit} disabled={loading} className="px-4 py-2 bg-amber-500 text-white rounded">{loading ? "Sending..." : "Send Enroll"}</button>
      </div>
    </div>
  );
}
