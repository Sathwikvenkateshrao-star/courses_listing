import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-white text-xl font-serif mb-4">Jnana Jyothi Academy</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering minds through knowledge and wisdom. Your journey to excellence starts here.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-amber-400 transition">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="mr-2">📍</span>
                <span className="text-slate-400">
                  Jnana Jyothi Academy<br />
                  N.S.Rao&Co main road Soraba<br />
                  Karnataka, India
                </span>
              </li>
              <li className="flex items-center">
                <span className="mr-2">📞</span>
                <a href="tel:+91-8561051555" className="text-slate-400 hover:text-amber-400 transition">
                  +91 8561051555
                </a>
              </li>
              <li className="flex items-center">
                <span className="mr-2">✉️</span>
                <a href="mailto:info@jnanajyothi.com" className="text-slate-400 hover:text-amber-400 transition">
                  info@jnanajyothi.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media / Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4">Office Hours</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Monday - Friday</li>
              <li>9:00 AM - 6:00 PM IST</li>
              <li className="pt-2">Saturday - Sunday</li>
              <li>10:00 AM - 4:00 PM IST</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 pt-8 text-center text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()} Jnana Jyothi Academy. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

