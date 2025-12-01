// src/components/EnrollModal.jsx
import React, { useState } from "react";
import axios from "axios";

export default function EnrollModal({ open, onClose, course }) {
  const [name, setName] = useState("");
  const [emailOrWhatsapp, setEmailOrWhatsapp] = useState("");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!name || !emailOrWhatsapp) {
      setError("Please enter your name and email or WhatsApp number.");
      return;
    }

    const payload = {
      name,
      email_or_whatsapp: emailOrWhatsapp, // adapt field name to your model
      course: course?.id || null,
      note,
    };

    try {
      setSending(true);
      const res = await axios.post("http://127.0.0.1:8000/api/enroll/", payload);
      setSuccess("Enrollment submitted successfully. We'll contact you soon.");
      setName("");
      setEmailOrWhatsapp("");
      setNote("");
    } catch (err) {
      console.error("Enroll error:", err);
      setError(
        err?.response?.data || "Something went wrong. Please try again later."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* modal */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold">Enroll for {course?.title}</h3>
              <p className="text-sm text-slate-500 mt-1">
                Fill your details and we'll reach out to complete enrollment.
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 ml-4"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Full name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full rounded-md border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Email or WhatsApp
              </label>
              <input
                type="text"
                value={emailOrWhatsapp}
                onChange={(e) => setEmailOrWhatsapp(e.target.value)}
                className="mt-1 block w-full rounded-md border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                placeholder="email@example.com or +91 98765 43210"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Note (optional)</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="mt-1 block w-full rounded-md border px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                rows="3"
                placeholder="Any preferences or queries..."
              />
            </div>

            {error && <div className="text-sm text-red-600">{String(error)}</div>}
            {success && <div className="text-sm text-green-600">{String(success)}</div>}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-md border hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={sending}
                className="px-4 py-2 rounded-md bg-amber-500 text-white hover:bg-amber-600 disabled:opacity-60"
              >
                {sending ? "Sending..." : "Submit Enrollment"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
