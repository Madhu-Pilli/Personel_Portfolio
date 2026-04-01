import React, { useState, useEffect } from 'react';
import { 
  User, 
  Code, 
  Briefcase, 
  BookOpen, 
  Award, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink,
  ChevronRight,
  Camera,
  Layers,
  Cpu,
  BrainCircuit
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skillGroups = [
    {
      category: "Programming & Core",
      items: ["C", "C++", "Python", "Object Oriented Programming", "Linux"]
    },
    {
      category: "AI & Machine Learning",
      items: ["Pandas", "Sk-learn", "TensorFlow", "Cupy", "XGBoost"]
    },
    {
      category: "Computer Vision & RAG",
      items: ["YOLO", "CVAT", "Label Studio", "LangChain", "ChromaDB", "Docling", "Hugging Face"]
    }
  ];

  const projects = [
    {
      title: "GATE QA | RAG | GEMINI 1.5 LLM",
      description: "Developed a Multi-Subject RAG System using ChromaDB with 11 specialized collections. Integrated Gemini 1.5 API to architect an automated pipeline for high-fidelity technical question generation.",
      tags: ["ChromaDB", "LangChain", "PyTorch", "Gemini API"],
      icon: <BrainCircuit size={24} />
    },
    {
      title: "Smart Grocery | Zero Human",
      description: "Detected 14 types of grocery items with 94% accuracy. System automatically counts items and generates billing without human intervention.",
      tags: ["YOLO", "Label Studio", "CVAT"],
      icon: <Cpu size={24} />
    },
    {
      title: "Road Segmentation Application",
      description: "Segments 10 different categories (road, trees, vehicles) with 92% accuracy. Designed to predict potholes using high-level CNN architectures like Darknet.",
      tags: ["CNN", "Darknet", "Jupyter"],
      icon: <Layers size={24} />
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/90 backdrop-blur-md py-4 border-b border-slate-800' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tighter text-white">
            MADHU<span className="text-blue-500">PILLI</span>
          </span>
          <div className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-widest">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education'].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`hover:text-blue-400 transition-colors ${activeSection === item.toLowerCase() ? 'text-blue-400' : 'text-slate-500'}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-40 pb-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-bold uppercase tracking-tighter">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Aspiring Machine Learning Engineer
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white leading-none">
              Engineering <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-400">Intelligence.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
              Specializing in 3D Perception and Foundation Models. Optimizing high-concurrency AI frameworks for real-time Financial and Agriculture Intelligence.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button onClick={() => scrollTo('projects')} className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-blue-500 hover:text-white transition-all duration-300">
                Explore Work
              </button>
              <div className="flex items-center gap-4 px-4">
                <a href="https://github.com" className="text-slate-500 hover:text-white transition-colors"><Github size={24}/></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin size={24}/></a>
                <a href="mailto:pillimadhu2892@gmail.com" className="text-slate-500 hover:text-white transition-colors"><Mail size={24}/></a>
              </div>
            </div>
          </div>
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-10"></div>
            <div className="relative w-full h-full rounded-full border-2 border-slate-800 p-4 overflow-hidden">
               {/* Replace with your image from the resume */}
               <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center border border-slate-700">
                  <User size={120} className="text-slate-800" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 border-t border-slate-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 mb-4">Background</h2>
              <h3 className="text-4xl font-bold text-white mb-6">Bridging Vision and Vector Search.</h3>
            </div>
            <div className="space-y-6 text-lg text-slate-400 leading-relaxed">
              <p>
                I am a B.Tech Computer Science student at Manav Rachna International Institute (CGPA 8.32), driven by the potential of Foundation Models and RAG architectures.
              </p>
              <p>
                My experience ranges from developing credit card fraud detection systems using ensemble models to building domain-specific RAG pipelines for technical examinations like GATE.
              </p>
              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-white font-bold text-2xl">94%</p>
                  <p className="text-sm uppercase tracking-widest text-slate-500">Detection Accuracy</p>
                </div>
                <div>
                  <p className="text-white font-bold text-2xl">11+</p>
                  <p className="text-sm uppercase tracking-widest text-slate-500">RAG Collections</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-900/30">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 mb-12 text-center">Technical Stack</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {skillGroups.map((group) => (
              <div key={group.category} className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors">
                <h4 className="text-white font-bold mb-6 flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(skill => (
                    <span key={skill} className="px-3 py-1.5 bg-slate-950 rounded-lg text-sm border border-slate-800 text-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 mb-4 text-center">Selected Projects</h2>
            <h3 className="text-4xl font-bold text-white text-center italic">Applied Intelligence.</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.title} className="group p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-blue-500/30 transition-all duration-500 relative overflow-hidden">
                <div className="mb-8 text-blue-500 group-hover:scale-110 transition-transform duration-500">
                  {project.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-slate-950">
        <div className="max-w-3xl mx-auto px-6">
           <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 mb-12">Professional Experience</h2>
           <div className="space-y-12">
              <div className="relative pl-8 border-l border-slate-800">
                 <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                 <h4 className="text-xl font-bold text-white">Machine Learning Intern</h4>
                 <p className="text-blue-400 font-bold text-sm mb-4">CODSOFT</p>
                 <p className="text-slate-400 text-sm leading-relaxed">
                    Implemented a hybrid ensemble of XGBoost and Isolation Forests for credit card fraud detection. 
                    Optimized via Hyperopt to achieve maximum precision-recall trade-off.
                 </p>
              </div>
           </div>
        </div>
      </section>

      {/* Education & Certs */}
      <section id="education" className="py-24 bg-slate-900/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 mb-12">Academic Journey</h2>
              <div className="space-y-8">
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800">
                  <h4 className="text-white font-bold">B.Tech in CS & Engineering</h4>
                  <p className="text-sm text-slate-500">Manav Rachna Int. Inst. | CGPA: 8.32</p>
                  <p className="text-blue-500 text-xs font-bold mt-2 italic">Class of 2027</p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800">
                  <h4 className="text-white font-bold">Intermediate (PCM)</h4>
                  <p className="text-sm text-slate-500">Sri Chaithanya Junior College | 96.4%</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 mb-12">Recognition</h2>
              <div className="grid gap-4">
                {["Microsoft Azure Certified", "Alibaba Cloud Certified", "NCC 'A' Certificate Holder"].map(cert => (
                  <div key={cert} className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                    <Award size={20} className="text-emerald-400" />
                    <span className="text-sm font-semibold">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-900">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-bold text-white mb-2">Pilli Madhu</h4>
            <p className="text-slate-500 text-sm italic">Engineering the future of autonomous systems.</p>
          </div>
          <div className="flex gap-4">
             <a href="mailto:pillimadhu2892@gmail.com" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold transition-all">
                Get In Touch
             </a>
          </div>
        </div>
        <div className="text-center mt-20 text-[10px] uppercase tracking-[0.4em] text-slate-700">
          Built with React & Precision | 2026
        </div>
      </footer>
    </div>
  );
};

export default App;