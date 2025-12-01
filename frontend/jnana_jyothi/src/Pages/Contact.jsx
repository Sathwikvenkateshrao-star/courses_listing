import React, { useState } from "react";
import { postContactMessage } from "../api/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const trimmedPayload = {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim(),
      };

      await postContactMessage(trimmedPayload);
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      const responseError =
        err?.response?.data?.detail ||
        Object.values(err?.response?.data || {})?.[0] ||
        "Failed to send message. Please try again later.";
      setError(responseError);
      console.error("Contact form error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-indigo-50 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-slate-600">
            Have questions about our courses? We'd love to hear from you!
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Address */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-slate-100 hover:shadow-xl transition">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">Address</h3>
            <p className="text-slate-600">
              Jnana Jyothi Academy<br />
              N.S.Rao&Co main road soraba,Shivmogga Dist <br />
              Karnataka, India
            </p>
          </div>

          {/* Phone */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-slate-100 hover:shadow-xl transition">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">Phone</h3>
            <p className="text-slate-600">
              WhatsApp: +91 8561051555<br />
              Call: +91 8880474664<br />
              Available 9 AM - 6 PM IST
            </p>
          </div>

          {/* Email */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-slate-100 hover:shadow-xl transition">
            <div className="text-4xl mb-4">✉️</div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">Email</h3>
            <p className="text-slate-600">
              <a href="mailto:info@jnanajyothi.com" className="text-amber-600 hover:underline">
                info@jnanajyothi.com
              </a>
              <br />
              <a href="mailto:support@jnanajyothi.com" className="text-amber-600 hover:underline">
                support@jnanajyothi.com
              </a>
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-12">
          <h2 className="text-2xl font-semibold text-slate-900 mb-8">Send us a Message</h2>

          {success && (
            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
              ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              ✗ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="your@email.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="+91 98765 43210"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                placeholder="Tell us how we can help..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-slate-400 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Map or Additional Info */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
          <h2 className="text-2xl font-semibold text-slate-900 mb-6">Office Hours</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-slate-800 mb-3">Monday - Friday</h3>
              <p className="text-slate-600">9:00 AM - 6:00 PM IST</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 mb-3">Saturday - Sunday</h3>
              <p className="text-slate-600">10:00 AM - 4:00 PM IST</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
