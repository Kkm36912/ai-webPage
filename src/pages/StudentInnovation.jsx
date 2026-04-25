import React from 'react';
import { Users, Trophy, Factory, Rocket } from 'lucide-react';
import innovationHero from '../assets/student-hero.jpg';
import hackathon1 from '../assets/hackathon1.jpg'; // Left hackathon image
import hackathon2 from '../assets/hackathon2.jpg'; // Right hackathon image

export default function StudentInnovation() {
  return (
    <div className="bg-white text-slate-800">
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative text-white py-24 sm:py-32 md:py-48 border-b-8 border-[#d8a849] flex flex-col items-center justify-center min-h-[50vh] md:min-h-[70vh]"
        style={{
          // Navy gradient overlay
          backgroundImage: `linear-gradient(to right, rgba(10, 25, 49, 0.85), rgba(10, 25, 49, 0.6)), url(${innovationHero})`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16 text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight mb-4 md:mb-6 drop-shadow-2xl leading-tight font-serif">
            Student Innovation and Engagement
          </h1>
          <p className="text-lg sm:text-2xl md:text-3xl text-[#d8a849] font-bold drop-shadow-lg px-2">
            Inspiring excellence through Artificial Intelligence
          </p>
        </div>
      </section>

      {/* 2. INTRO TEXT */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-20 px-4 sm:px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0a1931] font-serif mb-6 md:mb-8">
          Student Innovation and Engagement
        </h2>
        <p className="text-lg md:text-xl leading-relaxed text-slate-800 text-justify md:text-left">
          Students are central to the AI@Integral ecosystem. The initiative encourages active student participation in AI learning, research, and innovation activities. Through hands-on projects, competitions, and collaborative learning environments, students are empowered to explore real-world applications of Artificial Intelligence.
        </p>
      </section>

      {/* 3. HACKATHONS & INNOVATION CHALLENGES */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 md:py-24">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-10 md:mb-16 text-center">
            Hackathons & Innovation Challenges
          </h2>
          
          {/* Smart India Hackathon 2025 */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
              Smart India Hackathon 2025 – Internal Edition
            </h3>
            <div className="text-lg md:text-xl text-slate-800 space-y-3 mb-6">
              <p><strong className="text-[#0a1931]">Date:</strong> September 4 & 8, 2025</p>
              <p><strong className="text-[#0a1931]">Venue:</strong> Integral University, Lucknow</p>
            </div>
            <p className="text-lg md:text-xl text-slate-800 leading-relaxed mb-4 text-justify md:text-left">
              The Smart India Hackathon 2025 – Internal Edition was facilitated by the <strong className="text-[#0a1931]">Integral Startups Foundation – Centre for Incubation & Entrepreneurship Development (ISF-CIED)</strong> and organized under the initiatives of the <strong className="text-[#0a1931]">Ministry of Education’s Innovation Cell (MIC), Ministry of Education, Government of India; AICTE; Institution’s Innovation Council (IIC); and StartInUP, Government of Uttar Pradesh.</strong>
            </p>
            <p className="text-lg md:text-xl text-slate-800 leading-relaxed text-justify md:text-left">
              The event provided students with an opportunity to develop innovative solutions to real-world challenges, encouraging creativity, teamwork, and technological problem-solving while strengthening the culture of innovation and entrepreneurship within the university ecosystem.
            </p>
          </div>

          {/* Smart India Hackathon 2024 */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
              Smart India Hackathon 2024 – Software Edition
            </h3>
            <div className="text-lg md:text-xl text-slate-800 space-y-3 mb-6">
              <p><strong className="text-[#0a1931]">Date:</strong> December 11–12, 2024</p>
              <p><strong className="text-[#0a1931]">Venue:</strong> Integral University, Lucknow</p>
            </div>
            <p className="text-lg md:text-xl text-slate-800 leading-relaxed mb-4 text-justify md:text-left">
              The Smart India Hackathon 2024 – Software Edition was hosted by the <strong className="text-[#0a1931]">Integral Startups Foundation, Integral University</strong>, in collaboration with <strong className="text-[#0a1931]">AICTE, Government of India; the Ministry of Education’s Innovation Cell (MIC), Ministry of Education, Government of India; SBI Foundation; and the Inter Institutional Inclusive Innovations Center (i4C)</strong>.
            </p>
            <p className="text-lg md:text-xl text-slate-800 leading-relaxed text-justify md:text-left">
              The hackathon brought together student teams to design and develop technology-driven solutions for real-world problems, promoting innovation, interdisciplinary collaboration, and practical learning.
            </p>
          </div>

          {/* Hackathon Images (Exactly 2 Images) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <img 
              src= {hackathon1}
              alt="Hackathon Event" 
              className="w-full h-auto rounded-xl shadow-lg border border-slate-200"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <img 
              src= {hackathon2}
              alt="Hackathon Event Participants" 
              className="w-full h-auto rounded-xl shadow-lg border border-slate-200"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        </div>
      </section>

      {/* 4. STUDENT ENGAGEMENT IN AI (Colored Cards Section) */}
      <section className="w-full max-w-[1600px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-12 md:mb-16 text-center">
          Student Engagement in AI
        </h2>

        {/* Masonry-style Grid for Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Column 1: Workshops & Career Events */}
          <div className="flex flex-col gap-6 md:gap-8">
            {/* Workshops Card (Light Blue bg based on SS) */}
            <div className="bg-[#eef4ff] p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-blue-100">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">Workshops</h3>
              <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-800 list-disc pl-5">
                <li>Data Science: How To Get Started (May 30, 2023)</li>
                <li>Artificial Intelligence Workshop (Oct 5, 2023)</li>
                <li>Artificial Intelligence & Machine Learning (Jan 20, 2025)</li>
                <li>Hands-On AI: Build Your First Model (Sep 20, 2025)</li>
                <li>AI-Powered Python Programming (Jan 22, 2026)</li>
                <li>Agentic AI Workshop (Jan 19, 2026)</li>
              </ul>
            </div>

            {/* Career & Innovation Events Card (Light Blue bg) */}
            <div className="bg-[#eef4ff] p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-blue-100">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">Career & Innovation Events</h3>
              <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-800 list-disc pl-5">
                <li>Data Science, AI & ML Career Seminar (Aug 12, 2025)</li>
                <li>AI & Marketing Expert Lecture (Jul 15, 2025)</li>
                <li>Discover Your Career Path with AI (Oct 3, 2024)</li>
              </ul>
            </div>
          </div>

          {/* Column 2: Courses & Certifications */}
          <div className="flex flex-col">
            {/* Courses Card (Light Green bg based on SS) */}
            <div className="bg-[#f0fdf4] p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-green-100 h-full">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">Courses & Certifications</h3>
              <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-800 list-disc pl-5">
                <li>Applied Machine Learning & Deep Learning with Python (Jul 7, 2025)</li>
                <li>Design Thinking, AI & LLMs Certification Courses (Feb 5, 2026)</li>
                <li>Generative AI Short Term Course (Aug 18, 2025)</li>
              </ul>
            </div>
          </div>

          {/* Column 3: Internships & Fellowships */}
          <div className="flex flex-col">
            {/* Internships Card (Light Orange bg based on SS) */}
            <div className="bg-[#fff7ed] p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-orange-100 h-full">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6 text-center">Internships & Fellowships</h3>
              <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-800 list-disc pl-5">
                <li>AI & Robotics Research Internship (Nov 1, 2024)</li>
                <li>Microsoft AI Skilling & Internship Program (May 28, 2025)</li>
                <li>Empowering Women in AI – National Fellowship (Oct 27, 2025)</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* 5. 4-PILLAR ICONS SECTION */}
      <section className="w-full max-w-[1600px] mx-auto pb-16 md:pb-24 px-4 sm:px-6 md:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 text-center border-b border-slate-200 pb-16">
          
          {/* Column 1 */}
          <div className="flex flex-col items-center">
            <h3 className="text-2xl md:text-3xl font-bold text-[#0a1931]  mb-6 font-serif">AI Clubs</h3>
            <ul className="space-y-2 text-lg text-slate-800 mb-10 list-disc list-inside">
              <li>AI Chapters</li>
              <li>Peer Learning</li>
            </ul>
            <Users className="w-32 h-32 md:w-40 md:h-40 text-slate-900" strokeWidth={1} />
          </div>

          {/* Column 2 */}
          <div className="flex flex-col items-center">
            <h3 className="text-2xl md:text-3xl font-bold text-[#0a1931] mb-6 font-serif">Hackathons</h3>
            <ul className="space-y-2 text-lg text-slate-800 mb-10 list-disc list-inside">
              <li>Innovation Challenges</li>
              <li>Problem Solving</li>
            </ul>
            <Trophy className="w-32 h-32 md:w-40 md:h-40 text-slate-900" strokeWidth={1} />
          </div>

          {/* Column 3 */}
          <div className="flex flex-col items-center">
            <h3 className="text-2xl md:text-3xl font-bold text-[#0a1931] mb-6 font-serif">Industry Projects</h3>
            <ul className="space-y-2 text-lg text-slate-800 mb-10 list-disc list-inside">
              <li>Live Industry Projects</li>
              <li>Research Projects</li>
            </ul>
            <Factory className="w-32 h-32 md:w-40 md:h-40 text-slate-900" strokeWidth={1} />
          </div>

          {/* Column 4 */}
          <div className="flex flex-col items-center">
            <h3 className="text-2xl md:text-3xl font-bold text-[#0a1931] mb-6 font-serif">AI Startups</h3>
            <ul className="space-y-2 text-lg text-slate-800 mb-10 list-disc list-inside">
              <li>Entrepreneurship Support</li>
              <li>Prototype Development</li>
            </ul>
            <Rocket className="w-32 h-32 md:w-40 md:h-40 text-slate-900" strokeWidth={1} />
          </div>

        </div>

        {/* Conclusion Text */}
        <div className="max-w-4xl mx-auto pt-16">
          <p className="text-xl md:text-2xl italic font-bold text-slate-800 text-center mb-12">
            Encouraging students to innovate, build, and solve real-world challenges through AI.
          </p>
          
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">
            Students are encouraged to become:
          </h3>
          <ul className="space-y-2 md:space-y-3 text-xl md:text-2xl font-bold text-slate-800">
            <li>• AI Creators</li>
            <li>• Innovators</li>
            <li>• Researchers</li>
            <li>• Problem Solvers</li>
          </ul>
        </div>
      </section>

      {/* GLOBAL FOOTER */}
      <footer className="bg-[#0a1931] text-white py-12 md:py-16 text-center border-t-4 border-[#d8a849]">
        <p className="text-2xl md:text-4xl font-bold italic text-[#d8a849] font-serif mb-6 md:mb-8 px-4 md:px-6">
          "At Integral University, AI is not an add-on. AI is not a trend. AI is a culture."
        </p>
        <div className="w-24 md:w-32 h-1 bg-white/20 mx-auto mb-6 md:mb-8"></div>
        <p className="text-sm md:text-base text-slate-400 uppercase tracking-widest px-4">
          © {new Date().getFullYear()} Integral University AI Initiative
        </p>
      </footer>
      
    </div>
  );
}
