import React from 'react';
import { CheckCircle2, GraduationCap, Award, Lightbulb, Workflow } from 'lucide-react';
import academicsHero from '../assets/academic-hero.jpg';

export default function Academics() {
  const domains = [
    { title: "Agriculture", items: ["Agricultural Informatics and Artificial Intelligence"] },
    { title: "Bioengineering", items: ["Artificial Intelligence in Biomedical Engineering", "Artificial Intelligence in Biotechnology", "Artificial Intelligence in Food Technology", "Biomaterials and Artificial Organs"] },
    { title: "Bioscience", items: ["Artificial Intelligence in Biological Sciences"] },
    { title: "Business Administration", items: ["Artificial Intelligence", "Artificial Intelligence in Health & Applied Sciences"] },
    { title: "Chemistry", items: ["Advanced Applications of Artificial Intelligence in Chemical Sciences"] },
    { title: "Civil Engineering", items: ["Artificial Intelligence in Civil Engineering", "Artificial Intelligence in Geotechnical Engineering"] },
    { title: "Basic Medical Sciences", items: ["Introduction to Artificial Intelligence"] },
    { title: "Humanities & Social Sciences", items: ["Application of Artificial Intelligence in Social Science"] },
    { title: "Electrical Engineering", items: ["Artificial Neural Network", "Introduction to Artificial Neural Network"] },
    { title: "Electronics", items: ["Introduction to Artificial Intelligence & Applications"] },
    { title: "Faculty of Law", items: ["Artificial Intelligence and its Legal Implications"] },
    { title: "Mathematics & Statistics", items: ["Application of Artificial Intelligence in Mathematical Sciences"] },
    { title: "Pharmacy", items: ["Artificial Intelligence in Health & Applied Sciences"] },
    { title: "Physics", items: ["Artificial Intelligence and Physics"] },
    { title: "Physiotherapy", items: ["Artificial Intelligence in Physiotherapy"] },
    { title: "Polytechnic", items: ["Artificial Intelligence & Neural Network"] }
  ];

  return (
    <div className="bg-white text-slate-800">
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative text-white py-24 sm:py-32 md:py-48 border-b-8 border-[#d8a849] flex flex-col items-center justify-center min-h-[50vh] md:min-h-[70vh]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(10, 25, 49, 0.85), rgba(10, 25, 49, 0.6)), url(${academicsHero})`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16 text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight mb-4 md:mb-6 drop-shadow-2xl leading-tight font-serif">
            AI Integration in <br className="block sm:hidden" /> Academic Programs
          </h1>
          <p className="text-lg sm:text-2xl md:text-3xl text-[#d8a849] font-bold drop-shadow-lg px-2">
            Inspiring excellence through Artificial Intelligence
          </p>
        </div>
      </section>

      {/* 2. ACADEMIC INITIATIVES */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-8 md:mb-12 text-center border-b-4 border-[#d8a849] pb-3 md:pb-4 inline-block mx-auto flex justify-center w-max">
          Academic Initiatives
        </h2>
        <div className="bg-slate-50 p-6 sm:p-10 md:p-12 rounded-2xl md:rounded-3xl border border-slate-200 shadow-lg max-w-4xl mx-auto">
          <ul className="space-y-4 md:space-y-6 text-lg md:text-2xl text-slate-800">
            <li className="flex items-center gap-3 md:gap-4"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-sm flex-shrink-0"></div> X+ AI: Integration Across Disciplines</li>
            <li className="flex items-center gap-3 md:gap-4"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-sm flex-shrink-0"></div> Specialized Programmes in AI</li>
            <li className="flex items-center gap-3 md:gap-4"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-sm flex-shrink-0"></div> Certifications & Add-ons</li>
            <li className="flex items-center gap-3 md:gap-4"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-sm flex-shrink-0"></div> Project-based learning using AI technologies</li>
          </ul>
        </div>
      </section>

      {/* 3. X + AI: INTEGRATION ACROSS DISCIPLINES */}
      <section className="w-full max-w-[1600px] mx-auto py-16 md:py-20 px-4 sm:px-6 md:px-16">
        <div className="text-center max-w-5xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif mb-6 md:mb-8">
            X + AI: Integration Across Disciplines
          </h2>
          <p className="text-lg md:text-2xl text-slate-700 leading-relaxed text-justify md:text-center">
            AI@Integral follows a multidisciplinary integration model where Artificial Intelligence is embedded within domain-specific learning frameworks. AI is positioned as an enabler across disciplines rather than a standalone specialization.
          </p>
        </div>

        {/* Scaled Grid for Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16">
          {domains.map((domain, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border-t-4 border-[#0a1931] hover:border-[#d8a849] hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-lg md:text-xl font-bold text-[#0a1931] mb-4 md:mb-6 text-center">{domain.title}</h3>
              <ul className="space-y-2 md:space-y-3 text-slate-700">
                {domain.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm md:text-base leading-snug">
                    <span className="text-[#d8a849] font-bold mt-[-2px]">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-xl md:text-3xl text-[#0a1931] font-serif italic text-center max-w-4xl mx-auto font-medium">
          Every program includes domain-specific AI applications, ensuring graduates are future-ready and industry-aligned.
        </p>
      </section>

      {/* 4. SPECIALIZED PROGRAMS IN AI */}
      <section className="bg-[#0a1931] text-white py-16 md:py-24">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-16">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-10 md:mb-12 justify-center text-center">
            <GraduationCap className="w-10 h-10 md:w-12 md:h-12 text-[#d8a849]" />
            <h2 className="text-3xl md:text-5xl font-bold text-white font-serif">
              Specialized Programs in AI
            </h2>
          </div>
          <div className="bg-white/5 p-6 sm:p-10 md:p-14 rounded-2xl md:rounded-3xl border border-white/10 shadow-2xl max-w-5xl mx-auto overflow-hidden">
            <ul className="space-y-4 md:space-y-6 text-base md:text-xl text-slate-200">
              <li className="flex items-start gap-3 md:gap-4"><span className="text-[#d8a849] font-bold mt-1">■</span> <span>BCA (Data Science)</span></li>
              <li className="flex items-start gap-3 md:gap-4"><span className="text-[#d8a849] font-bold mt-1">■</span> <span>BCA (Artificial Intelligence/ Machine Learning)</span></li>
              <li className="flex items-start gap-3 md:gap-4"><span className="text-[#d8a849] font-bold mt-1">■</span> <span>B.Tech-CSE (Data Science and Artificial Intelligence) in collaboration with IBM</span></li>
              <li className="flex items-start gap-3 md:gap-4"><span className="text-[#d8a849] font-bold mt-1">■</span> <span>B.Tech-CSE (Cloud Computing and Artificial Intelligence) in collaboration with IBM</span></li>
              <li className="flex items-start gap-3 md:gap-4"><span className="text-[#d8a849] font-bold mt-1">■</span> <span>B. Tech - CSE (Artificial Intelligence and Machine Learning) in collaboration with HCLTech</span></li>
              <li className="flex items-start gap-3 md:gap-4"><span className="text-[#d8a849] font-bold mt-1">■</span> <span>B. Tech - CSE (Cyber Security and Artificial Intelligence) in collaboration with HCLTech</span></li>
              <li className="flex items-start gap-3 md:gap-4"><span className="text-[#d8a849] font-bold mt-1">■</span> <span>M. Tech -CSE (Robotics & Artificial Intelligence)</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. CERTIFICATIONS, OUTCOMES & FRAMEWORK */}
      <section className="w-full max-w-[1600px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          
          {/* Certifications */}
          <div className="bg-slate-50 p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border border-slate-200 shadow-lg">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <Award className="w-6 h-6 md:w-8 md:h-8 text-[#0a1931]" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#0a1931] font-serif">Certifications & Add-ons</h2>
            </div>
            <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-700">
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> AI & Data Science Certifications</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Generative AI Workshops</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Industry-Linked AI Training Modules</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Skill-Based Micro-Credentials</li>
            </ul>
          </div>

          {/* Student Learning Outcomes */}
          <div className="bg-slate-50 p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border border-slate-200 shadow-lg">
            <div className="flex items-center gap-3 mb-5 md:mb-6">
              <Lightbulb className="w-6 h-6 md:w-8 md:h-8 text-[#0a1931]" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#0a1931] font-serif">Student Learning Outcomes</h2>
            </div>
            <p className="text-base md:text-lg font-medium text-slate-800 mb-4 md:mb-6">Students develop competencies in:</p>
            <ul className="space-y-3 md:space-y-4 text-base md:text-lg text-slate-700">
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Machine Learning</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Data Science and Analytics</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Generative AI</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Intelligent Systems</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> AI Applications across various domains</li>
            </ul>
          </div>

          {/* Curriculum Framework */}
          <div className="bg-slate-50 p-6 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl border border-slate-200 shadow-lg">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <Workflow className="w-6 h-6 md:w-8 md:h-8 text-[#0a1931]" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#0a1931] font-serif">Curriculum Framework</h2>
            </div>
            <ul className="space-y-3 md:space-y-5 text-base md:text-lg text-slate-700">
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> AI Foundation Exposure</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Domain-Specific AI Electives</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> AI-Based Capstone Projects</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Industry-Oriented Case Studies</li>
              <li className="flex items-start gap-3"><span className="font-bold text-[#d8a849] mt-[-2px]">•</span> Applied Laboratory Work</li>
            </ul>
          </div>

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