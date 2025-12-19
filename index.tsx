import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Download, 
  Mail, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Layers, 
  ChevronRight,
  MessageSquare,
  Send,
  Cpu,
  Globe,
  Briefcase,
  GraduationCap,
  Award,
  Search,
  CheckCircle2,
  Phone,
  MapPin,
  Bot
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const RESUME_URL = "https://firebasestorage.googleapis.com/v0/b/recyclemybin-4665c.appspot.com/o/Resume.pdf?alt=media&token=e3b8f5e0-4d5a-4467-a1b3-c93c1870eaf2";
const LINKEDIN_URL = "https://www.linkedin.com/in/shashank-jamdade-a6b19a108/";

const RESUME_DATA = {
  name: "Shashank Jamdade",
  role: "Lead Backend Engineer",
  location: "Bangalore, India",
  bio: "Lead Backend Engineer with 7+ years of experience building scalable, secure and event-driven microservices in fintech and enterprise solutions. Expertise in Java 17/21, Spring Boot 3.x, Kafka, and GenAI systems using LangChain and Llama. Proven track record of handling 50M+ transactions/month and reducing latency by 22%.",
  email: "jshashank388@gmail.com",
  phone: "+91 8454093554",
  linkedin: LINKEDIN_URL,
  skills: {
    backend: ["Java 17/21", "Spring Boot", "WebFlux", "Spring Security 6", "Kafka", "gRPC", "Hibernate/JPA", "OAuth2/JWT"],
    genAI: ["LangChain", "Llama 3.3", "ChromaDB", "RAG", "Function Calling", "FastAPI", "Vector DBs", "Groq API"],
    cloud: ["AWS (EC2/S3/IAM)", "EKS (Kubernetes)", "Docker", "Jenkins", "GitHub Actions", "Prometheus", "Grafana"],
    frontend: ["Flutter 3.32", "Android", "iOS", "Kotlin", "Web Development"]
  },
  experience: [
    {
      company: "AU small finance bank",
      role: "Lead Software Developer",
      period: "11/2020 - Present",
      location: "Bangalore",
      description: "Driving backend engineering for high-traffic banking microservices.",
      achievements: [
        "Built & optimized 10+ Spring Boot microservices (Gateway, Auth, Customer 360, RM Profile, Notifications, etc.).",
        "Maintained backend systems handling 50–60 million API transactions per month.",
        "Improved API performance by 22% using Redis caching, DB indexing & async patterns.",
        "Reduced system downtime to <1% via circuit breaker + retry + fallback strategies.",
        "Enabled 3x traffic scalability using Kafka + Docker + EKS horizontal autoscaling.",
        "Led and mentored 4–5 backend developers through code reviews and design sessions."
      ]
    },
    {
      company: "Sunday Mobility",
      role: "Android Developer",
      period: "09/2017 - 10/2020",
      location: "Mumbai",
      description: "Delivered high-impact mobile solutions and large-scale applications.",
      achievements: [
        "Delivered large-scale apps including Realme Paysa, Oppo Kash, Remidio & Crowd-Wisdom.",
        "Contributed to UI, business logic, backend API integrations & production deployments.",
        "Took ownership of technically challenging features with aggressive release timelines."
      ]
    }
  ],
  projects: [
    {
      title: "WhatsApp Banking RM Bot",
      desc: "GenAI-powered WhatsApp chatbot that understands customer queries, identifies intent, and performs secure banking operations. Reduced support tickets by 40% and improved speed 3x.",
      tags: ["Spring Boot", "LangChain", "Llama 3.3", "ChromaDB", "WhatsApp API"],
      image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "RBI Compliance Monitoring Bot",
      desc: "Intelligent compliance assistant leveraging GenAI to analyze regulatory documents, flag non-compliant transactions, and summarize RBI circulars.",
      tags: ["Spring Boot", "Phidata (Agentic)", "Qdrant DB", "Llama 3.3", "Groq API"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    },
    {
      title: "Sampark & AU Hub",
      desc: "Internal banking applications providing interface to connect RMs to customers and managing employee services like HRMS and service desk.",
      tags: ["Flutter", "Spring Boot", "Microservices", "Internal Hosting"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
      link: "#"
    }
  ],
  education: [
    {
      school: "Saraswati College of Engg",
      degree: "BE (IT)",
      year: "08/2012 – 05/2016",
      details: "Navi Mumbai"
    }
  ]
};

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-6 py-4">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <div className="text-xl font-bold tracking-tighter cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        SHASHANK<span className="text-purple-500">.</span>JAMDADE
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium">
        <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
        <a href="#experience" className="hover:text-purple-400 transition-colors">Experience</a>
        <a href="#projects" className="hover:text-purple-400 transition-colors">Projects</a>
        <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
      </div>
      <div className="flex items-center gap-4">
        <a 
          href={`mailto:${RESUME_DATA.email}`}
          className="hidden sm:block text-xs font-mono text-gray-500 hover:text-white transition-colors"
        >
          {RESUME_DATA.email}
        </a>
        <button 
          onClick={() => window.open(RESUME_URL, '_blank')}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-purple-500/20"
        >
          Resume
        </button>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-20 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          OPEN TO STRATEGIC LEADERSHIP
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Building <span className="text-gradient">high-scale</span> event-driven systems.
        </h1>
        <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
          {RESUME_DATA.bio}
        </p>
        <div className="flex flex-wrap gap-4">
          <button onClick={() => window.open(RESUME_URL, '_blank')} className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all">
            <Download size={18} />
            Download CV
          </button>
          <div className="flex gap-4 items-center ml-4">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors"><Linkedin size={24} /></a>
            <a href="#" className="p-2 text-gray-400 hover:text-white transition-colors"><Github size={24} /></a>
            <a href={`mailto:${RESUME_DATA.email}`} className="p-2 text-gray-400 hover:text-white transition-colors"><Mail size={24} /></a>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="aspect-square rounded-3xl overflow-hidden glass border-white/10 p-4 animate-float">
          <img 
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop" 
            alt="Shashank Jamdade"
            className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
        <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border border-white/10 hidden md:block">
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">7+</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest">Years Exp.</div>
            </div>
            <div className="w-[1px] bg-white/10"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">50M+</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest">TPS Scale</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    {role: 'bot', text: "Namaste! I'm Shashank's AI assistant. Ask me about his microservices expertise at AU Bank or his GenAI projects like the Compliance Bot."}
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are Shashank Jamdade's professional AI representative. 
          Context from Resume:
          - Name: ${RESUME_DATA.name}
          - Title: ${RESUME_DATA.role}
          - Expertise: Java 17/21, Spring Boot, Microservices, Kafka, AWS, GenAI (LangChain, Llama 3.3).
          - Key Achievement: Handling 50-60 million API transactions/month at AU Small Finance Bank.
          - Major Projects: WhatsApp Banking RM Bot, RBI Compliance Monitoring Bot.
          - Current Role: Lead Software Developer at AU Small Finance Bank.
          - Education: BE (IT) from Saraswati College of Engg.
          - Location: ${RESUME_DATA.location}
          Guidelines: Professional, technically deep, and concise. If asked about hiring or contacting, mention his email ${RESUME_DATA.email} or his phone ${RESUME_DATA.phone}.`,
        }
      });
      setMessages(prev => [...prev, {role: 'bot', text: response.text || "I'm processing that inquiry. Feel free to ask about his technical stack or recent GenAI work!"}]);
    } catch (e) {
      setMessages(prev => [...prev, {role: 'bot', text: "Apologies, I hit a slight connection glitch. Ask me again?"}]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] print:hidden">
      {isOpen ? (
        <div className="glass w-80 h-96 rounded-2xl border border-white/20 flex flex-col shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="font-bold text-sm text-purple-400">GenAI Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">&times;</button>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                  m.role === 'user' ? 'bg-purple-600 text-white shadow-lg' : 'glass border-white/10 text-gray-200'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-purple-500 text-[10px] animate-pulse">Thinking in Java...</div>}
          </div>
          <div className="p-3 bg-white/5 border-t border-white/10 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 bg-transparent border-none outline-none text-xs text-white"
            />
            <button onClick={handleSend} className="p-1 hover:text-purple-400 text-gray-400 transition-colors">
              <Send size={16} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-xl shadow-purple-500/20 transition-all hover:scale-110 group"
        >
          <Bot className="group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  );
};

const Skills = () => {
  const categories = [
    { title: "Backend", icon: <Terminal size={20} />, skills: RESUME_DATA.skills.backend },
    { title: "GenAI & LLM", icon: <Cpu size={20} />, skills: RESUME_DATA.skills.genAI },
    { title: "Cloud & Ops", icon: <Globe size={20} />, skills: RESUME_DATA.skills.cloud },
    { title: "App Development", icon: <Layers size={20} />, skills: RESUME_DATA.skills.frontend },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <Code2 className="text-purple-500" /> Stack & Expertise
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="glass p-8 rounded-3xl border-white/5 hover:border-purple-500/30 transition-all group">
              <div className="mb-6 p-3 bg-white/5 rounded-2xl inline-block text-purple-400 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[11px] font-medium text-gray-400 hover:text-white hover:bg-purple-500/10 transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => (
  <section id="projects" className="py-20 px-6 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-bold mb-4">Core Projects</h2>
          <p className="text-gray-500">Innovating at the intersection of Fintech and AI Automation.</p>
        </div>
        <a href="#" className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors">
          View Repository <ChevronRight size={16} />
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {RESUME_DATA.projects.map((p, idx) => (
          <div key={idx} className="group glass rounded-3xl overflow-hidden border-white/5 hover:border-white/10 transition-all">
            <div className="h-48 overflow-hidden relative">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all"><ExternalLink size={20} /></button>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-[10px] font-bold uppercase tracking-wider text-gray-500 px-2 py-1 bg-white/5 rounded-md border border-white/5">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Experience = () => (
  <section id="experience" className="py-20 px-6">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-16 text-center">Career Timeline</h2>
      <div className="space-y-16">
        {RESUME_DATA.experience.map((job, idx) => (
          <div key={idx} className="relative group">
            <div className="md:grid md:grid-cols-4 md:gap-12">
              <div className="mb-4 md:mb-0 md:text-right">
                <div className="text-purple-500 font-bold text-lg">{job.company}</div>
                <div className="text-gray-500 text-xs font-mono uppercase tracking-widest">{job.period}</div>
                <div className="text-gray-600 text-[10px] mt-1 italic">{job.location}</div>
              </div>
              <div className="md:col-span-3 border-l-2 border-white/5 md:pl-12 pl-8 relative">
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-purple-500 group-hover:scale-150 transition-transform"></div>
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">{job.role}</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed italic">{job.description}</p>
                <ul className="space-y-4">
                  {job.achievements.map((pt, pIdx) => (
                    <li key={pIdx} className="flex gap-4 text-gray-300 text-sm leading-relaxed">
                      <CheckCircle2 size={16} className="text-purple-500 flex-shrink-0 mt-1" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const MetaSections = () => (
  <section className="py-20 px-6 bg-white/[0.01]">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
      <div className="glass p-8 rounded-3xl border-white/5">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
          <GraduationCap className="text-purple-500" /> Education
        </h3>
        {RESUME_DATA.education.map((edu, idx) => (
          <div key={idx}>
            <div className="font-bold text-white text-lg">{edu.school}</div>
            <div className="text-purple-400 text-sm font-semibold">{edu.degree}</div>
            <div className="text-gray-500 text-xs mt-1 mb-2 font-mono uppercase tracking-wider">{edu.year}</div>
            <p className="text-gray-400 text-sm italic">{edu.details}</p>
          </div>
        ))}
      </div>
      <div className="glass p-8 rounded-3xl border-white/5">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
          <Award className="text-purple-500" /> Professional Focus
        </h3>
        <div className="space-y-6">
           <div>
              <h4 className="text-sm font-bold text-gray-200 mb-2 uppercase tracking-widest">Architectural Expertise</h4>
              <p className="text-xs text-gray-400 leading-relaxed">High-performance APIs, CQRS, Event-Driven Architecture, Circuit Breakers, Horizontal Scaling, Performance Optimization, CI/CD Pipeline, Scalability.</p>
           </div>
           <div className="w-full h-[1px] bg-white/5"></div>
           <div>
              <h4 className="text-sm font-bold text-gray-200 mb-2 uppercase tracking-widest">Security & Ops</h4>
              <p className="text-xs text-gray-400 leading-relaxed">OAuth2/JWT, Encryption, Hashing, ELK, Grafana, Prometheus, Jenkins, GitHub Actions.</p>
           </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-20 px-6 border-t border-white/5">
    <div className="max-w-6xl mx-auto">
      <div className="glass p-12 rounded-[40px] relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 p-32 bg-purple-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 p-32 bg-blue-600/10 blur-[120px] rounded-full"></div>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Let's talk <span className="text-gradient">Backend & AI.</span></h2>
        <p className="text-gray-400 mb-10 max-w-lg mx-auto">Available for technical leadership roles, microservices architecture, and GenAI automation consulting.</p>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10">
           <div className="glass p-4 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400"><Mail size={20} /></div>
              <div className="text-left">
                 <div className="text-[10px] uppercase text-gray-500 font-bold">Email</div>
                 <div className="text-sm font-medium">{RESUME_DATA.email}</div>
              </div>
           </div>
           <div className="glass p-4 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400"><Phone size={20} /></div>
              <div className="text-left">
                 <div className="text-[10px] uppercase text-gray-500 font-bold">Contact</div>
                 <div className="text-sm font-medium">{RESUME_DATA.phone}</div>
              </div>
           </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <a href={`mailto:${RESUME_DATA.email}`} className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-white/10">
            Hire Me
          </a>
          <div className="flex gap-4">
             <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="w-14 h-14 flex items-center justify-center glass rounded-2xl text-gray-400 hover:text-white hover:border-purple-500/50 transition-all"><Linkedin /></a>
             <a href="#" className="w-14 h-14 flex items-center justify-center glass rounded-2xl text-gray-400 hover:text-white hover:border-purple-500/50 transition-all"><Github /></a>
             <a href="#" className="w-14 h-14 flex items-center justify-center glass rounded-2xl text-gray-400 hover:text-white hover:border-purple-500/50 transition-all"><Twitter /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 text-center text-gray-600 text-[10px] border-t border-white/5 tracking-[0.3em] uppercase">
    &copy; 2024 {RESUME_DATA.name.toUpperCase()} &bull; BANGALORE, INDIA &bull; ARCHITECTED WITH GEMINI
  </footer>
);

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <MetaSections />
      <Contact />
      <Footer />
      <AIChat />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);