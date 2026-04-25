import React from 'react';
import iuCareBg from '../assets/iucare-bg.jpg'
import lab1 from '../assets/IuCarelab1.jpg'
import lab2 from '../assets/IuCarelab2.jpg'
import lab3 from '../assets/IuCarelab3.jpg'
import lab4 from '../assets/IuCarelab4.jpg'
import lab5 from '../assets/IuCarelab5.jpg'
import Robo1 from '../assets/IuRoboLab1.jpg'
import Robo2 from '../assets/IuRoboLab2.jpg'
import Robo3 from '../assets/IuRoboLab3.jpg'
import Robo4 from '../assets/IuRoboLab4.jpg'
import Robo5 from '../assets/IuRoboLab5.jpg'

export default function Iucare() {
  const labCards = [
    {
      title: "AI Foundations & Computational Thinking Lab",
      borderColor: "border-[#3b82f6]", 
      focusAreas: ["Computational Thinking", "Python Programming", "AI Fundamentals", "Algorithms & Problem Solving", "AI for Non-Engineering Disciplines"],
      stackTitle: "Software Stack",
      stack: ["Python", "Anaconda", "Jupyter Notebook", "VS Code", "Git & GitHub", "Linux (Ubuntu)"],
      imgSrc: lab1 
    },
    {
      title: "Applied Machine Learning & Data Science Lab",
      borderColor: "border-[#a855f7]", 
      focusAreas: ["Supervised Learning", "Deep Learning", "Feature Engineering", "Model Optimization", "Data Engineering"],
      stackTitle: "Software Stack",
      stack: ["Scikit-learn", "TensorFlow", "PyTorch", "Pandas & NumPy", "Apache Spark"],
      imgSrc: lab2
    },
    {
      title: "Data Analytics & Business Intelligence Lab",
      borderColor: "border-[#22c55e]", 
      focusAreas: ["Business Analytics", "Data Visualization", "Dashboard Development", "Decision Support Systems", "Predictive Models"],
      stackTitle: "Software Stack",
      stack: ["Python", "R & RStudio", "KNIME", "Metabase", "PostgreSQL"],
      imgSrc: lab3
    },
    {
      title: "AI Innovation & Emerging Technologies Studio",
      borderColor: "border-[#d946ef]", 
      focusAreas: ["Generative AI", "Prompt Engineering", "LLM Fine-Tuning", "AI Startups", "Rapid Prototyping"],
      stackTitle: "Software Stack",
      stack: ["LangChain", "Streamlit", "FastAPI", "Docker", "Stable Diffusion"],
      imgSrc: lab4
    },
    {
      title: "Advanced AI & GPU Computing Lab",
      borderColor: "border-[#ef4444]", 
      focusAreas: ["Large Model Training", "Distributed Computing", "Parallel Processing", "AI Research Projects"],
      stackTitle: "Infrastructure Stack",
      stack: ["Multi-GPU Servers", "CUDA", "Kubernetes", "Docker", "Linux Server"],
      imgSrc: lab5
    }
  ];

  return (
    <div className="bg-white text-slate-800">
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative text-white py-24 sm:py-32 md:py-48 border-b-8 border-[#d8a849] flex flex-col items-center justify-center min-h-[50vh] md:min-h-[70vh]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(10, 25, 49, 0.85), rgba(10, 25, 49, 0.6)), url(${iuCareBg})`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16 text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl md:text-7xl font-black tracking-tight mb-4 md:mb-6 drop-shadow-2xl leading-tight font-serif">
            IUCARE - Integral University Centre for AI Research & Education
          </h1>
          <p className="text-lg sm:text-xl md:text-3xl text-[#d8a849] font-bold drop-shadow-lg px-2">
            Inspiring excellence through Artificial Intelligence
          </p>
        </div>
      </section>

      {/* 2. INTRO TEXT */}
      <section className="w-full max-w-[1400px] mx-auto py-16 md:py-20 px-4 sm:px-6 md:px-16 text-lg md:text-2xl leading-relaxed text-justify text-slate-700">
        <p>
          IUCARE - Integral University Centre for AI Research & Education, serves as the research and innovation hub of the AI@Integral Initiative. The centre promotes interdisciplinary research, technological innovation, and collaborative projects in emerging Artificial Intelligence domains. IUCARE provides a platform where faculty members, researchers, and students work together to develop AI-driven solutions addressing real-world challenges.
        </p>
      </section>

      {/* 3. OBJECTIVES & KEY RESEARCH AREAS */}
      <section className="w-full max-w-[1400px] mx-auto pb-16 md:pb-20 px-4 sm:px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1931] font-serif mb-6 md:mb-8 border-b-4 border-[#d8a849] pb-2 md:pb-3 inline-block">Objectives</h2>
            <ul className="space-y-3 md:space-y-4 text-lg md:text-xl text-slate-800 mt-2 md:mt-4">
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Promote advanced research in Artificial Intelligence</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Encourage interdisciplinary collaboration among departments</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Support student innovation and research projects</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Facilitate collaboration with industry and research institutions</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Contribute to scholarly publications and funded research projects</li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1931] font-serif mb-6 md:mb-8 border-b-4 border-[#d8a849] pb-2 md:pb-3 inline-block">Key Research Areas</h2>
            <ul className="space-y-3 md:space-y-4 text-lg md:text-xl text-slate-800 mt-2 md:mt-4">
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Generative Artificial Intelligence</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Machine Learning and Deep Learning</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Natural Language Processing</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Computer Vision</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> AI for Healthcare</li>
              <li className="flex items-start gap-3"><span className="font-bold text-xl md:text-2xl text-[#d8a849] mt-[-2px]">•</span> Intelligent Automation and Smart Systems</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. CORE LABORATORY ECOSYSTEM */}
      <section className="w-full max-w-[1400px] mx-auto py-12 md:py-16 px-4 sm:px-6 md:px-16 text-lg md:text-xl text-slate-800 leading-relaxed">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif text-center mb-8 md:mb-10">Core Laboratory Ecosystem</h2>
        <p className="mb-6 md:mb-8">
          IUCARE hosts a comprehensive laboratory ecosystem designed to support experimentation, research, and innovation in Artificial Intelligence and emerging technologies.
        </p>
        <p className="mb-4 md:mb-6">The core laboratories include:</p>
        <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 font-medium">
          <li className="flex items-center gap-3"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-full flex-shrink-0"></div> AI Foundations & Computational Thinking Lab</li>
          <li className="flex items-center gap-3"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-full flex-shrink-0"></div> Applied Machine Learning & Data Science Lab</li>
          <li className="flex items-center gap-3"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-full flex-shrink-0"></div> Data Analytics & Business Intelligence Lab</li>
          <li className="flex items-center gap-3"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-full flex-shrink-0"></div> AI Innovation & Emerging Technologies Studio</li>
          <li className="flex items-center gap-3"><div className="w-2 h-2 md:w-3 md:h-3 bg-[#d8a849] rounded-full flex-shrink-0"></div> Advanced AI & GPU Computing Lab</li>
        </ul>
        <p>
          These laboratories collectively enable research experimentation, prototype development, advanced analytics, and real-world AI solution development across multiple domains.
        </p>
      </section>

      {/* 5. INFRASTRUCTURE HIGHLIGHTS */}
      <section className="w-full max-w-[1400px] mx-auto py-12 md:py-16 px-4 sm:px-6 md:px-16 text-lg md:text-xl text-slate-800 leading-relaxed bg-slate-50 rounded-2xl md:rounded-3xl border border-slate-200">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif text-center mb-8 md:mb-10">Infrastructure Highlights</h2>
        <p className="mb-4 md:mb-6 text-center max-w-4xl mx-auto">The infrastructure supporting IUCARE includes:</p>
        <div className="flex flex-col items-center">
          <ul className="space-y-4 md:space-y-6 mb-6 md:mb-8 w-full max-w-4xl">
            <li className="flex items-center gap-3 md:gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100"><div className="w-3 h-3 md:w-4 md:h-4 bg-[#0a1931] rounded-sm flex-shrink-0"></div> GPU-enabled high-performance AI computing systems</li>
            <li className="flex items-center gap-3 md:gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100"><div className="w-3 h-3 md:w-4 md:h-4 bg-[#0a1931] rounded-sm flex-shrink-0"></div> Interdisciplinary research and collaborative innovation projects</li>
            <li className="flex items-center gap-3 md:gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100"><div className="w-3 h-3 md:w-4 md:h-4 bg-[#0a1931] rounded-sm flex-shrink-0"></div> Industry-supported laboratories and applied technology platforms</li>
          </ul>
        </div>
        <p className="text-center max-w-5xl mx-auto mt-4 md:mt-6 text-base md:text-lg italic text-slate-600">
          This advanced infrastructure strengthens the University's capacity to conduct cutting-edge AI research, foster innovation, and support industry collaboration.
        </p>
      </section>

      {/* 6. LAB CARDS (Mobile Image & Padding Fixes) */}
      <section className="w-full max-w-[1600px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16">
        <div className="flex flex-col gap-12 md:gap-16">
          {labCards.map((lab, idx) => (
            <div key={idx} className="flex flex-col lg:flex-row bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
              <div className={`w-full lg:w-[55%] p-6 sm:p-8 md:p-14 border-l-8 md:border-l-[12px] ${lab.borderColor}`}>
                <h3 className="text-2xl md:text-4xl font-bold text-[#0a1931] font-serif mb-6 md:mb-10">{lab.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
                  <div>
                    <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">Focus Areas</h4>
                    <ul className="space-y-2 md:space-y-3 text-base md:text-lg text-slate-700">
                      {lab.focusAreas.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 md:gap-3">
                          <span className="font-bold text-[#d8a849] mt-[-2px]">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 md:mb-6">{lab.stackTitle}</h4>
                    <ul className="space-y-2 md:space-y-3 text-base md:text-lg text-slate-700">
                      {lab.stack.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 md:gap-3">
                          <span className="font-bold text-[#d8a849] mt-[-2px]">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-[45%] bg-slate-100">
                <img 
                  src={lab.imgSrc} 
                  alt={lab.title} 
                  className="w-full h-64 sm:h-80 lg:h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. ADVANCED ROBOTICS (Mobile Grid Fixes) */}
      <section className="w-full max-w-[1600px] mx-auto py-16 md:py-24 px-4 sm:px-6 md:px-16 border-t border-slate-200">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0a1931] font-serif text-center mb-6 md:mb-10">Advanced Robotics & Autonomous Systems</h2>
        <p className="text-lg md:text-2xl text-slate-700 text-center max-w-6xl mx-auto leading-relaxed mb-10 md:mb-16">
          The facility integrates AI with robotics, embedded systems, and automation technologies. It supports intelligent system development, autonomous navigation research, industrial robotics applications, and smart system design.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
          <img src={Robo1} alt="Robotics Lab 1" className="w-full h-56 md:h-64 object-cover rounded-xl shadow-md border border-slate-200" onError={(e) => e.target.style.display='none'} />
          <img src={Robo2} alt="Robotics Lab 2" className="w-full h-56 md:h-64 object-cover rounded-xl shadow-md border border-slate-200" onError={(e) => e.target.style.display='none'} />
          <img src={Robo3} alt="Robotics Lab 3" className="w-full h-56 md:h-64 object-cover rounded-xl shadow-md border border-slate-200" onError={(e) => e.target.style.display='none'} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
          <img src={Robo5} alt="Robotics Lab 4" className="w-full h-64 md:h-72 object-cover rounded-xl shadow-md border border-slate-200" onError={(e) => e.target.style.display='none'} />
          <img src={Robo4} alt="Robotics Lab 5" className="w-full h-64 md:h-72 object-cover rounded-xl shadow-md border border-slate-200" onError={(e) => e.target.style.display='none'} />
        </div>
      </section>

      {/* 8. GLOBAL FOOTER */}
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