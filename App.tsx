import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code2, 
  Layout, 
  Server, 
  Smartphone, 
  MapPin,
  ChevronRight,
  ChevronDown,
  Download,
  Menu,
  X,
  Zap,
  CheckCircle2,
  AlertCircle,
  Play,
  Globe
} from 'lucide-react';
import { Project, ExperienceItem, EducationItem } from './types';

// Helper for full technology names in tooltips
const getFullTechName = (tag: string): string => {
  const map: Record<string, string> = {
    'React': 'React.js Frontend Library',
    'TypeScript': 'TypeScript Programming Language',
    'Supabase': 'Supabase Open Source Firebase Alternative',
    'React Native': 'React Native Mobile Framework',
    'Firebase': 'Google Firebase Backend Suite',
    'GPS Services': 'Global Positioning System Integration',
    'Android': 'Android Mobile Operating System',
    'Laravel': 'PHP Laravel Web Framework',
    'MySQL': 'MySQL Relational Database',
    'NodeJS': 'Node.js Runtime Environment',
    'Redis': 'Redis In-Memory Data Store',
    'WordPress': 'WordPress Content Management System',
    'Freelance': 'Independent Contract Project',
    'Web Design': 'User Interface & Experience Design',
    'SEO': 'Search Engine Optimization',
    'Tailwind CSS': 'Utility-First CSS Framework',
    'Framer Motion': 'Production-Ready Animation Library',
    'Socket.io': 'Real-Time Bidirectional Communication',
    'Express': 'Express.js Node Web Framework',
    'MongoDB': 'NoSQL Document Database',
    'Next.js': 'Next.js React Framework',
    'PostgreSQL': 'Advanced Open Source Relational Database',
    'Python/Django': 'Django Web Framework for Python',
    'Figma Design': 'Figma Collaborative Interface Design',
    'Cross-Platform': 'Multi-platform Application Development',
    'SQL Optimization': 'Database Query Performance Tuning'
  };
  return map[tag] || tag;
};

// Components
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ['home', 'about', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100; // Offset for header height

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 bg-slate-950/95 backdrop-blur-lg border-b border-white/10 ${isScrolled ? 'py-2 sm:py-3 shadow-2xl' : 'py-3 sm:py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="text-lg sm:text-xl font-bold font-heading tracking-tighter hover:opacity-80 transition-opacity z-10">
          LUCKY<span className="text-blue-500">.</span>DEV
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-xs lg:text-sm font-medium transition-all duration-300 relative group ${
                activeSection === link.id ? 'text-blue-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-500 transition-all duration-300 ${
                activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </a>
          ))}
          <a 
            href="mailto:lhlongwane81@gmail.com" 
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 lg:px-5 py-2 rounded-full text-xs lg:text-sm font-semibold transition-all shadow-lg shadow-blue-500/20 active:scale-95"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center z-10" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-slate-950/98 backdrop-blur-xl border-b border-white/5 py-4 sm:py-6 px-4 sm:px-6 space-y-2 sm:space-y-4 shadow-2xl transition-all duration-300 origin-top ${mobileMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}`}>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            className={`block text-base sm:text-lg font-medium transition-colors py-2 min-h-[44px] flex items-center ${
              activeSection === link.id ? 'text-blue-400' : 'text-slate-300'
            }`}
            onClick={(e) => handleNavClick(e, link.href)}
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

const SectionHeading = ({ subtitle, title }: { subtitle: string, title: string }) => (
  <div className="mb-8 sm:mb-12">
    <span className="text-blue-500 font-semibold tracking-wider uppercase text-xs block mb-2">{subtitle}</span>
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading">{title}</h2>
  </div>
);

const ProjectCard = ({ project }: { project: Project; key?: React.Key }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggleExpand = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a')) return;
    setIsExpanded(!isExpanded);
  };

  return (
    <div 
      className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl glass-card transition-all duration-500 cursor-pointer ${project.featured ? 'md:col-span-2' : ''} ${isExpanded ? 'ring-2 ring-blue-500/50 bg-slate-900/50 shadow-2xl' : 'hover:border-white/20 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10'}`}
      onClick={toggleExpand}
    >
      <div className={`aspect-video overflow-hidden transition-all duration-500 ${isExpanded ? 'h-40 sm:h-48 md:h-64' : 'h-auto'}`}>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800';
          }}
        />
        {isExpanded && (
          <div className="absolute top-4 right-4 z-10 no-print">
            <button 
              className="p-2 bg-slate-950/80 rounded-full text-white hover:bg-slate-800 transition-colors backdrop-blur-sm shadow-lg"
              onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
      
      <div className="p-4 sm:p-6 md:p-8">
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          {project.tags.map(tag => (
            <div key={tag} className="relative group/tag">
              <span className="px-2 sm:px-3 py-1 bg-blue-500/10 text-blue-400 text-[9px] sm:text-[10px] font-bold uppercase rounded-full border border-blue-500/20 block cursor-help">
                {tag}
              </span>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate-800 text-white text-[10px] font-semibold rounded-lg opacity-0 group-hover/tag:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-30 shadow-xl border border-white/10 scale-95 group-hover/tag:scale-100 origin-bottom no-print">
                {getFullTechName(tag)}
                {/* Arrow */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between items-start mb-2 sm:mb-3">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-heading pr-2">{project.title}</h3>
          <div className={`transition-transform duration-300 no-print flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}>
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500 group-hover:text-blue-400 mt-1" />
          </div>
        </div>
        
        <p className={`text-sm sm:text-base text-slate-400 mb-4 sm:mb-6 transition-all duration-300 ${isExpanded ? 'hidden' : 'line-clamp-2'}`}>
          {project.description}
        </p>

        {/* Expanded Content Section */}
        <div 
          ref={contentRef}
          className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1500px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
        >
          <div className="space-y-8">
            {/* Overview */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" /> Project Overview
              </h4>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                {project.longDescription || project.description}
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 no-print">
          {project.link ? (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 font-bold hover:text-blue-300 transition-colors px-3 sm:px-4 py-2 bg-blue-500/10 rounded-xl text-xs sm:text-sm min-h-[40px]"
            >
              {project.link.includes('play.google.com') ? (
                <>Get on Play Store <Play className="w-4 h-4" /></>
              ) : (
                <>Visit Website <Globe className="w-4 h-4" /></>
              )}
            </a>
          ) : (
             <span className="text-slate-600 text-xs italic">Private Repository</span>
          )}
          
          <button 
            className="text-[9px] sm:text-[10px] font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-widest py-2"
          >
            {isExpanded ? 'Collapse' : 'Expand Details'}
          </button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const projects: Project[] = useMemo(() => [
    {
      id: 'salema',
      title: 'Salema | Safety at a Shake',
      description: 'Critical mobile safety app that automates emergency alerts with live location tracking via "Shake to Alert".',
      longDescription: 'Salema ensures your safety by sending emergency SMS alerts to trusted contacts with your live location—providing help when you need it most. Just give your phone a quick shake to send out an alert to your chosen contacts instantly.',
      tags: ['React Native', 'Firebase', 'GPS Services', 'Android'],
      link: 'https://play.google.com/store/apps/details?id=com.maduane.salema&hl=en_ZA&pli=1',
      image: 'https://simaagencies.co.za/wp-content/uploads/2024/07/SALEMA-Main-Mockup-scaled.jpg',
      featured: true
    },
    {
      id: 'nannygold',
      title: 'NannyGold Platform',
      description: 'We connect families with vetted, professional nannies that fit your lifestyle.',
      longDescription: 'A comprehensive full-stack marketplace connecting domestic workers and households across South Africa. Built using React and TypeScript for a robust frontend, and powered by Supabase for secure backend data, authentication, and real-time features. The platform ensures a seamless and safe experience for both families and caregivers.',
      tags: ['React', 'TypeScript', 'Supabase'],
      link: 'https://app.nannanygold.co.za',
      image: 'https://images.unsplash.com/photo-1591528663737-1017df6916a0?auto=format&fit=crop&q=80&w=800',
      featured: true
    },
    {
      id: 'sima',
      title: 'Sima Agencies',
      description: 'Corporate web presence for a prominent service agency, built for performance and lead generation.',
      longDescription: 'Developed as a freelance project for Sima Agencies, this WordPress-based solution provides a robust platform for client interaction, service listings, and brand storytelling.',
      tags: ['WordPress', 'Freelance', 'Web Design', 'SEO'],
      link: 'https://simaagencies.co.za/',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      featured: false
    },
    {
      id: 'aconsultant',
      title: 'A-Consultant Engineering',
      description: 'Professional digital ecosystem for a premier multi-disciplinary engineering consultancy firm.',
      longDescription: 'A high-end corporate platform developed for A-Consultant, a leading engineering company. The solution focuses on presenting complex structural and civil engineering services, automating technical project portfolios, and streamlining CRM lead generation.',
      tags: ['React', 'Tailwind CSS', 'Framer Motion'],
      link: 'https://aconsultant.co.za',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
      featured: false
    }
  ], []);

  const experience: ExperienceItem[] = [
    {
      company: 'Siyakha Consulting',
      role: 'Software Developer',
      period: '2024 - Present',
      description: [
        'Contributed to various web development projects using Laravel and Python Django frameworks.',
        'Developed and maintained backend functionalities and integrated third-party APIs.',
        'Optimized database queries (MySQL & PostgreSQL) for improved performance.',
        'Collaborated with development teams using MVC architecture and RESTful services.'
      ]
    },
    {
      company: 'Codetribe Academy',
      role: 'Web and Mobile Developer Trainee',
      period: '2023',
      description: [
        'Studied foundational backend development with Node.js and Express.js.',
        'Developed clean, maintainable code focusing on RESTful API design principles.',
        'Created responsive and visually appealing UIs for web and mobile using React.js and React Native.',
        'Assisted in translating complex design concepts into functional UI/UX components.'
      ]
    },
    {
      company: 'Newleigh Business Solution',
      role: 'Junior IT Technician',
      period: '2021 - 2022',
      description: [
        'Provided excellent customer service for IT needs and troubleshooting.',
        'Adapted to changing project requirements and assisted in achieving project goals.',
        'Maintained thorough documentation of IT procedures and configurations.'
      ]
    }
  ];

  const education: EducationItem[] = [
    { institution: 'Mlab', degree: 'React Development Certificate', year: '2023', details: 'Specialized training in modern React patterns, state management, and ecosystem integration.' },
    { institution: 'FNB App of the Year', degree: 'Fullstack Software Developer Certificate', year: '2023', details: 'Recognized for excellence in fullstack architecture and mobile application innovation.' },
    { institution: 'PLP Academy', degree: 'Software Development Certificate', year: '2023', details: 'SQL, Flutter, Web Tech, Python (Django)' },
    { institution: 'CTU', degree: 'Power BI & Cyber Security', year: '2022', details: 'Certifications in Microsoft Power BI and Cyber Security fundamentals.' },
    { institution: 'Thasululo FET College', degree: 'IT Systems Support NQF Level 5', year: '2012' }
  ];

  const handleDownloadCV = () => {
    // Download the actual CV PDF file
    const link = document.createElement('a');
    link.href = '/Lucky_Hlongwane_CV.pdf';
    link.download = 'Lucky_Hlongwane_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative pt-24 pb-16 sm:pt-32 sm:pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 overflow-hidden min-h-screen flex items-center">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-blue-600/10 rounded-full blur-[100px] sm:blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] bg-purple-600/10 rounded-full blur-[80px] sm:blur-[120px]"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-6 animate-pulse no-print initial-hidden animate-fadeIn">
            Open to new opportunities
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-heading mb-4 sm:mb-6 tracking-tight leading-tight px-4 initial-hidden animate-fadeInUp delay-100">
            Lucky <span className="gradient-text">Hlongwane</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-400 max-w-2xl mb-8 sm:mb-10 font-light px-4 initial-hidden animate-fadeInUp delay-200">
            Passionate Software Developer with <span className="text-white font-medium">2.5+ years</span> of hands-on experience building performant Web & Mobile applications.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 hero-buttons no-print px-4 initial-hidden animate-fadeInUp delay-300">
            <a 
              href="#projects" 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-slate-950 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-sm sm:text-base min-h-[48px]"
            >
              View Projects <ChevronRight className="w-4 h-4" />
            </a>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 sm:px-8 py-3 sm:py-4 glass-card text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/10 text-sm sm:text-base min-h-[48px]"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-8 sm:mt-16 flex items-center justify-center gap-4 sm:gap-6 text-slate-500 social-links no-print initial-hidden animate-fadeInUp delay-400">
            <a href="mailto:lhlongwane81@gmail.com" className="hover:text-white transition-all duration-300 p-2 hover:bg-white/5 rounded-lg hover:scale-110 hover:-translate-y-1"><Mail className="w-5 h-5 sm:w-6 sm:h-6" /></a>
            <a href="https://www.linkedin.com/in/lucky-hlongwane-317218ba/" target="_blank" className="hover:text-white transition-all duration-300 p-2 hover:bg-white/5 rounded-lg hover:scale-110 hover:-translate-y-1"><Linkedin className="w-5 h-5 sm:w-6 sm:h-6" /></a>
            <a href="https://github.com/Tshikamisava" target="_blank" className="hover:text-white transition-all duration-300 p-2 hover:bg-white/5 rounded-lg hover:scale-110 hover:-translate-y-1"><Github className="w-5 h-5 sm:w-6 sm:h-6" /></a>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="about" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="My Expertise" title="Technical Skills & Proficiencies" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Layout className="text-blue-500" />, title: "Frontend", skills: ["ReactJS", "Next.js", "Tailwind CSS", "Figma Design"] },
              { icon: <Server className="text-purple-500" />, title: "Backend", skills: ["NodeJS", "Express", "Laravel", "Python/Django"] },
              { icon: <Smartphone className="text-pink-500" />, title: "Mobile", skills: ["React Native", "Flutter", "Cross-Platform"] },
              { icon: <Code2 className="text-emerald-500" />, title: "Database", skills: ["MySQL", "PostgreSQL", "MongoDB", "SQL Optimization"] }
            ].map((box, idx) => (
              <div key={idx} className="glass-card p-6 sm:p-8 rounded-2xl hover:border-white/20 transition-all duration-300 group hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 initial-hidden animate-scaleIn" style={{animationDelay: `${idx * 100}ms`}}>
                <div className="mb-4 sm:mb-6 bg-white/5 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 no-print">
                  {box.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 font-heading">{box.title}</h3>
                <ul className="space-y-2">
                  {box.skills.map((skill) => (
                    <li key={skill} className="text-slate-400 text-sm flex items-center gap-2">
                      <div className="w-1 h-1 bg-blue-500 rounded-full no-print"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Career Journey" title="Work Experience" />
          
          <div className="space-y-8 relative before:absolute before:left-0 md:before:left-1/2 before:top-0 before:h-full before:w-[1px] before:bg-white/10">
            {experience.map((item, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row gap-6 sm:gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-0 w-4 h-4 bg-blue-600 rounded-full border-4 border-slate-950 z-10 shadow-[0_0_15px_rgba(37,99,235,0.5)] no-print"></div>
                <div className="w-full md:w-1/2">
                  <div className="glass-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 initial-hidden animate-slideInLeft" style={{animationDelay: `${idx * 150}ms`}}>
                    <span className="text-blue-500 font-bold text-xs sm:text-sm mb-2 block">{item.period}</span>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading mb-1">{item.role}</h3>
                    <p className="text-base sm:text-lg text-white/70 mb-3 sm:mb-4">{item.company}</p>
                    <ul className="space-y-3">
                      {item.description.map((point, i) => (
                        <li key={i} className="text-slate-400 text-sm flex gap-3">
                          <ChevronRight className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5 no-print" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Selected Work" title="Recent Projects" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Education & Contacts */}
      <section id="contact" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          <div>
            <SectionHeading subtitle="Academic Record" title="Education" />
            <div className="space-y-4 sm:space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className="flex gap-4 sm:gap-6 group initial-hidden animate-slideInLeft" style={{animationDelay: `${idx * 100}ms`}}>
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-blue-600/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 no-print">
                    <span className="text-base sm:text-xl font-bold text-blue-500">{edu.year.slice(-2)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base sm:text-lg font-bold font-heading break-words">{edu.degree}</h4>
                    <p className="text-sm sm:text-base text-slate-400 break-words">{edu.institution}</p>
                    {edu.details && <p className="text-slate-500 text-xs sm:text-sm mt-1 break-words">{edu.details}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading subtitle="Get in Touch" title="Contact Information" />
            <div className="glass-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl space-y-4 sm:space-y-6 initial-hidden animate-slideInRight delay-200">
              <div className="flex items-center gap-3 sm:gap-4 group hover:bg-white/5 p-3 rounded-xl transition-all duration-300 hover:scale-105">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest font-bold">Call Me</p>
                  <p className="text-base sm:text-lg font-medium text-white break-all">067 096 2825</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 group hover:bg-white/5 p-3 rounded-xl transition-all duration-300 hover:scale-105">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-600/10 rounded-xl flex items-center justify-center text-purple-500 flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest font-bold">Email Me</p>
                  <p className="text-sm sm:text-lg font-medium text-white break-all">lhlongwane81@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 group hover:bg-white/5 p-3 rounded-xl transition-all duration-300 hover:scale-105">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-pink-600/10 rounded-xl flex items-center justify-center text-pink-500 flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-widest font-bold">Location</p>
                  <p className="text-base sm:text-lg font-medium text-white break-words">Germiston, South Africa</p>
                </div>
              </div>

              <button 
                onClick={handleDownloadCV}
                className="w-full py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 mt-4 shadow-xl shadow-blue-500/20 active:scale-95 hover:scale-105 no-print text-sm sm:text-base min-h-[48px]"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" /> Download CV
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 border-t border-white/5 bg-slate-950 no-print">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-xl sm:text-2xl font-bold font-heading mb-2">LUCKY<span className="text-blue-500">.</span>DEV</h2>
            <p className="text-slate-500 text-xs sm:text-sm">© 2024 Lucky Hlongwane. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
            <a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors">Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors">About</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors">Projects</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a href="https://www.linkedin.com/in/lucky-hlongwane-317218ba/" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
            </a>
            <a href="https://github.com/Tshikamisava" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Github className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;