import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FlaskConical, Users, Lightbulb, Building2, Network, Trophy, CheckCircle2 } from 'lucide-react';
import heroBg from '../assets/HomeSectionBg.png'; 
import globalImg from '../assets/globalRankHome.jpg';

export default function Home() {
  const unifiedPillars = [
    { title: "AI in Academics", link: "/academics", icon: <BookOpen className="w-8 h-8" />, desc: "Embedding AI concepts across undergraduate and postgraduate curricula to prepare students for emerging technological landscapes." },
    { title: "Research & Development", link: "/research", icon: <FlaskConical className="w-8 h-8" />, desc: "Encouraging faculty and student research in advanced AI technologies and interdisciplinary domains." },
    { title: "Faculty Development", link: "/faculty", icon: <Users className="w-8 h-8" />, desc: "Organizing training programs, workshops, and certifications to build AI competencies among faculty members." },
    { title: "Student Engagement", link: "/student-innovation", icon: <Lightbulb className="w-8 h-8" />, desc: "Promoting innovation through AI clubs, hackathons, competitions, and project-based learning initiatives." },
    { title: "Institutional Transformation", link: "/transformation", icon: <Building2 className="w-8 h-8" />, desc: "Exploring AI-based solutions to improve administrative efficiency and digital governance within the university." },
    { title: "IUCARE", link: "/iucare", icon: <Network className="w-8 h-8" />, desc: "Integral University Centre for AI Research & Education: A strategic institutional effort for integration." }
  ];

  const focusAreas = [
    "AI in Healthcare & Medical Research",
    "Smart Agriculture & Sustainable Farming",
    "Digital Governance & Administrative Efficiency",
    "AI in Business Analytics & Management",
    "Smart Infrastructure & Urban Planning",
    "AI Ethics, Law & Policy"
  ];

  return (
    <div className="bg-white text-slate-800">
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative text-white py-24 sm:py-32 md:py-48 border-b-8 border-[#d8a849] flex flex-col items-center justify-center min-h-[50vh] md:min-h-[70vh]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(10, 25, 49, 0.8), rgba(10, 25, 49, 0.5)), url(${heroBg})`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16 text-center flex flex-col items-center">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight mb-4 md:mb-8 uppercase drop-shadow-2xl leading-tight md:leading-tight font-serif">
            AI@Integral <br className="block md:hidden" /> Initiative
          </h1>
          <p className="text-lg sm:text-2xl md:text-4xl text-[#d8a849] font-medium italic max-w-5xl mx-auto drop-shadow-lg px-2">
            Inspiring excellence through Artificial Intelligence
          </p>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16 text-lg md:text-2xl leading-relaxed text-justify">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-6 md:mb-10 border-b-4 border-[#d8a849] pb-3 md:pb-4 inline-block">The Initiative</h2>
        <p className="mb-6 md:mb-8 text-slate-700">
          The <strong className="text-slate-900">AI@Integral Initiative</strong> represents a strategic institutional effort by Integral University to integrate Artificial Intelligence across academic programs, research activities, innovation ecosystems, and administrative processes.
        </p>
        <p className="text-slate-700">
          The initiative aims to prepare students and faculty for the rapidly evolving AI-driven world while promoting interdisciplinary collaboration, technological innovation, and responsible use of Artificial Intelligence. Through this initiative, Integral University seeks to build a dynamic ecosystem that fosters <strong className="text-[#0a1931]">learning, research excellence, innovation, and societal impact through AI technologies.</strong>
        </p>
      </section>

      {/* 3. GLOBAL RECOGNITION (WURI) */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 md:py-24">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="p-3 md:p-4 bg-[#0a1931] text-[#d8a849] rounded-xl shadow-md">
                <Trophy className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#0a1931] font-serif">Global Recognition</h3>
            </div>
            <p className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-3 md:mb-4">Recognized in WURI Rankings 2024</p>
            <p className="text-base md:text-lg font-bold text-[#d8a849] uppercase tracking-widest mb-6 md:mb-8">Category: Generative AI Applications</p>
            <p className="text-slate-600 leading-relaxed text-lg md:text-2xl">
              Integral University has been recognized in the <strong>World University Rankings for Innovation (WURI)</strong> under the <strong>Generative AI category</strong>, reflecting the university’s commitment to advancing innovation through Artificial Intelligence.
            </p>
          </div>
          <div className="bg-white p-3 md:p-4 rounded-2xl shadow-xl border border-slate-200">
            <img 
              src={globalImg}
              alt="WURI Ranking Recognition" 
              className="w-full h-auto rounded-xl"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="text-center p-4 md:p-6 text-sm md:text-base text-slate-400 italic border-t border-slate-100 mt-3 md:mt-4">
              Official WURI 2024 Recognition
            </div>
          </div>
        </div>
      </section>

      {/* 4. UNIFIED CORE COMPONENTS */}
      <section className="w-full max-w-[1600px] mx-auto py-16 md:py-32 px-4 sm:px-6 md:px-16 bg-white">
        <h3 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-20 text-[#0a1931] font-serif uppercase tracking-tight">
          Core Components & Strategic Pillars
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-10">
          {unifiedPillars.map((pillar, idx) => (
            <Link 
              key={idx} 
              to={pillar.link}
              className="block bg-slate-50 p-6 md:p-10 rounded-2xl border border-slate-200 shadow-sm hover:shadow-2xl hover:border-[#d8a849] hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-[#0a1931] text-[#d8a849] flex items-center justify-center mb-6 md:mb-8 group-hover:bg-[#d8a849] group-hover:text-[#0a1931] transition-colors duration-300 shadow-lg">
                {pillar.icon}
              </div>
              <h4 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-[#0a1931] font-serif">{pillar.title}</h4>
              <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                {pillar.desc}
              </p>
              <div className="mt-6 md:mt-8 font-bold text-[#d8a849] flex items-center gap-2 group-hover:translate-x-2 transition-transform uppercase tracking-wider text-xs md:text-sm">
                Explore <span className="text-lg md:text-xl">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. VISION & MISSION */}
      <section className="bg-[#0a1931] text-white py-16 md:py-32 border-t-8 border-[#d8a849]">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20">
          <div className="bg-white/5 p-8 md:p-16 rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-[#d8a849] font-serif uppercase tracking-widest">
              Vision
            </h3>
            <p className="text-xl md:text-2xl leading-relaxed text-slate-200 italic font-medium">
              "To establish Integral University as a leading center for Artificial Intelligence education, research, and innovation, contributing to technological advancement and societal development."
            </p>
          </div>
          <div className="bg-white/5 p-8 md:p-16 rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-[#d8a849] font-serif uppercase tracking-widest">
              Mission
            </h3>
            <ul className="space-y-4 md:space-y-6 text-lg md:text-xl text-slate-200">
              <li className="flex items-start gap-3 md:gap-4">
                <span className="text-[#d8a849] font-bold text-xl md:text-2xl">✓</span> Integrate AI across academic programs
              </li>
              <li className="flex items-start gap-3 md:gap-4">
                <span className="text-[#d8a849] font-bold text-xl md:text-2xl">✓</span> Promote interdisciplinary AI research and innovation
              </li>
              <li className="flex items-start gap-3 md:gap-4">
                <span className="text-[#d8a849] font-bold text-xl md:text-2xl">✓</span> Develop AI competencies among students and faculty
              </li>
              <li className="flex items-start gap-3 md:gap-4">
                <span className="text-[#d8a849] font-bold text-xl md:text-2xl">✓</span> Encourage ethical & responsible use of AI
              </li>
              <li className="flex items-start gap-3 md:gap-4">
                <span className="text-[#d8a849] font-bold text-xl md:text-2xl">✓</span> Foster collaboration with industry and research orgs
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. INSTITUTIONAL FOCUS AREAS */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-10 md:mb-16 text-[#0a1931] font-serif uppercase tracking-tight">
          Institutional Focus Areas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {focusAreas.map((area, index) => (
            <div key={index} className="flex items-center gap-4 md:gap-6 p-6 md:p-8 border border-slate-200 rounded-xl md:rounded-2xl bg-slate-50 hover:bg-[#0a1931] hover:text-white transition-all duration-300 shadow-sm group">
              <CheckCircle2 className="w-8 h-8 md:w-10 md:h-10 text-[#d8a849] flex-shrink-0" />
              <span className="font-semibold text-slate-800 group-hover:text-white text-lg md:text-2xl transition-colors duration-300">{area}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. GLOBAL FOOTER */}
      <footer className="bg-[#0a1931] text-white py-12 md:py-16 text-center border-t-4 border-[#d8a849]">
        <p className="text-2xl md:text-4xl font-bold italic text-[#d8a849] mb-6 md:mb-8 px-4 md:px-6 font-serif">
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

