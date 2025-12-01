import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-indigo-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">
            About Jnana Jyothi Academy
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Empowering minds through ancient wisdom and modern teaching methods
          </p>
        </div>

        {/* Founder Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-12 mb-12">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            
            {/* Founder Photo + Name */}
            <div className="flex-shrink-0 text-center">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-amber-200 to-indigo-200 border-4 border-amber-400 shadow-xl overflow-hidden flex items-center justify-center mx-auto">
                <img 
                  src="img/s.png" 
                  alt="Founder" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Founder Details */}
              <p className="mt-4 text-2xl font-serif font-bold text-amber-700">
                Jyothi Nadahalli Soraba
              </p>
              <p className="text-sm text-slate-600 italic">
                Founder & Lead Mentor
              </p>
            </div>

            {/* Founder Info */}
            <div className="flex-grow text-center md:text-left">
              <h2 className="text-3xl font-serif text-slate-900 mb-4">Our Founder</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Welcome to Jnana Jyothi Academy, where ancient wisdom meets modern learning. 
                Our journey began with a passion to make the sacred sciences of Jyothishya, 
                Handwriting Mastery, and Ghandari Vidya accessible to everyone.
              </p>
              <p className="text-slate-700 leading-relaxed">
                With years of dedicated study and practice, we've created a learning environment 
                that combines traditional knowledge with contemporary teaching methods, ensuring 
                that every student can unlock their inner potential and discover the profound 
                insights these disciplines offer.
              </p>
            </div>

          </div>
        </div>

        {/* Our Journey Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-serif text-slate-900 mb-8 text-center">Our Journey</h2>
          
          <div className="space-y-6">
            {[
              {
                step: 1,
                title: "The Beginning",
                text:
                  "Our journey started with a deep fascination for ancient Indian sciences and a desire to preserve and share this knowledge with the world. We recognized that these timeless disciplines hold the key to understanding ourselves and the universe around us."
              },
              {
                step: 2,
                title: "Years of Learning",
                text:
                  "Through dedicated study under renowned masters and continuous practice, we mastered the intricate details of Jyothishya (Vedic Astrology), Handwriting Analysis, and Ghandari Vidya. Each discipline opened new dimensions of understanding and wisdom."
              },
              {
                step: 3,
                title: "Modern Approach",
                text:
                  "We realized that traditional teaching methods, while valuable, needed to be adapted for the modern learner. We developed innovative teaching techniques that make complex concepts easy to understand and apply in daily life."
              },
              {
                step: 4,
                title: "Building the Academy",
                text:
                  "Jnana Jyothi Academy was born from the vision to create a peaceful, supportive learning environment where students can explore these sacred sciences at their own pace, with expert guidance and a community of like-minded learners."
              }
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advantages Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 md:p-12">
          <h2 className="text-3xl font-serif text-slate-900 mb-8 text-center">
            Advantages of Learning These Courses
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { 
                icon: "🌟", 
                title: "Self-Discovery", 
                text: 
                  "Gain deep insights into your personality, strengths, and life path through Jyothishya and Handwriting Analysis. Understand yourself better and make informed decisions."
              },
              { 
                icon: "📚", 
                title: "Ancient Wisdom", 
                text: 
                  "Learn from time-tested knowledge systems that have guided millions for thousands of years. Connect with the wisdom of our ancestors in a modern context."
              },
              { 
                icon: "💼", 
                title: "Career Opportunities", 
                text: 
                  "Develop skills that can lead to a fulfilling career as an astrologer, handwriting analyst, or consultant. Help others while building a meaningful profession."
              },
              { 
                icon: "🧘", 
                title: "Inner Peace", 
                text: 
                  "Find clarity and peace of mind by understanding the cosmic influences in your life. Reduce anxiety and confusion through knowledge and self-awareness."
              },
              { 
                icon: "🤝", 
                title: "Help Others", 
                text: 
                  "Use your knowledge to guide friends, family, and clients through life's challenges. Make a positive impact on others' lives with your expertise."
              },
              { 
                icon: "🎯", 
                title: "Better Decision Making", 
                text: 
                  "Learn to read planetary influences and timing to make better life decisions. Choose the right moments for important actions and avoid unnecessary obstacles."
              },
            ].map((adv, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border border-amber-200"
              >
                <div className="text-3xl mb-4">{adv.icon}</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">
                  {adv.title}
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  {adv.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-serif text-slate-900 mb-4">
            Ready to Begin Your Journey?
          </h3>
          <p className="text-slate-600 mb-6">
            Join us and discover the transformative power of these ancient sciences.
          </p>
          <Link
            to="/courses"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-3 rounded-lg transition duration-300 shadow-lg"
          >
            Explore Our Courses
          </Link>
        </div>

      </div>
    </div>
  );
}
