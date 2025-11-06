
import React, { useRef, useState } from 'react';
import { WebsiteIcon, PortfolioIcon, SeoIcon, LandingPageIcon, ECommerceIcon, UiUxIcon, AiIcon, ChatbotIcon, AutomationIcon, DashboardIcon, EmailIcon, LinkedInIcon, GitHubIcon, PortfolioLinkIcon, MenuIcon, CloseIcon } from './components/Icons';

// --- DATA --- //
const services = [
  { icon: <WebsiteIcon />, title: "Website Creation (Static/Dynamic)" },
  { icon: <PortfolioIcon />, title: "Portfolio Website Development" },
  { icon: <SeoIcon />, title: "Web Redesign & SEO Optimization" },
  { icon: <LandingPageIcon />, title: "Landing Page Creation" },
  { icon: <ECommerceIcon />, title: "E-Commerce Website Setup" },
  { icon: <UiUxIcon />, title: "App UI/UX Design" },
  { icon: <AiIcon />, title: "AI Integration for Websites" },
  { icon: <ChatbotIcon />, title: "AI Chatbot Setup" },
  { icon: <AutomationIcon />, title: "Workflow Automation" },
  { icon: <DashboardIcon />, title: "Custom Dashboard Creation" },
];

const projects = [
    { title: "DeManual AI Calendar", link: "#", icon: '🗓️', gradient: 'from-blue-500 to-purple-500', description: "AI-powered smart productivity calendar." },
    { title: "CMWS", link: "#", icon: '🏢', gradient: 'from-indigo-500 to-teal-400', description: "Modern business management web solution." },
    { title: "NoteBack", link: "#", icon: '📝', gradient: 'from-orange-500 to-pink-500', description: "Cloud-based note-taking and backup tool." },
    { title: "Learnify", link: "#", icon: '📚', gradient: 'from-cyan-400 to-purple-500', description: "AI learning assistant for students." },
    { title: "AI Code Reviewer", link: "#", icon: '🤖', gradient: 'from-violet-600 to-blue-400', description: "AI-driven code review web app." },
    { title: "CyberGuard", link: "#", icon: '🛡️', gradient: 'from-blue-600 to-green-400', description: "Cybersecurity awareness & defense portal." },
    { title: "Bondify", link: "#", icon: '💬', gradient: 'from-purple-500 to-pink-500', description: "Smart social connection and networking app." },
    { title: "MatchPulse", link: "#", icon: '❤️', gradient: 'from-red-500 to-violet-500', description: "Intelligent matchmaking web platform." },
    { title: "NameSpark", link: "#", icon: '💡', gradient: 'from-yellow-400 to-blue-500', description: "AI name generator for startups and brands." },
    { title: "3D Solar System", link: "#", icon: '🌌', gradient: 'from-gray-800 via-gray-900 to-black', description: "Interactive 3D solar system visualization." },
    { title: "VinYouTube", link: "#", icon: '▶️', gradient: 'from-red-600 to-black', description: "Minimal YouTube clone with smart filters." },
];


// --- NAVBAR --- //
const Navbar = ({ navLinks }: { navLinks: { name: string, onClick: () => void }[] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg shadow-lg shadow-black/10">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <button onClick={navLinks[0].onClick} className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-80 transition-opacity">
              V
            </button>
          </div>
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <button key={link.name} onClick={link.onClick} className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors relative group">
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                </button>
              ))}
            </div>
          </nav>
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} type="button" className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white" aria-controls="mobile-menu" aria-expanded="false">
              <span className="sr-only">Open main menu</span>
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`} id="mobile-menu">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/30">
          {navLinks.map((link) => (
            <button key={link.name} onClick={() => { link.onClick(); setIsOpen(false); }} className="text-gray-300 hover:bg-white/10 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium">
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

// --- SECTION COMPONENTS --- //

const HeroSection = React.forwardRef<HTMLElement, { onWorkClick: () => void; onHireClick: () => void; }>(({ onWorkClick, onHireClick }, ref) => (
  <section ref={ref} className="min-h-screen flex items-center justify-center relative overflow-hidden text-white p-4 pt-20 md:pt-16">
    <div className="absolute inset-0 z-0">
      <div className="absolute top-[-20%] left-[-20%] w-96 h-96 bg-cyan-400/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-96 h-96 bg-purple-600/20 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
    </div>
    <div className="relative z-10 text-center bg-black/10 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-2xl glow-border">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400">
        Building Modern Websites & AI Solutions for the Future
      </h1>
      <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-8">
        I create responsive websites, smart AI integrations, and automation tools that help brands and creators scale effortlessly.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button onClick={onWorkClick} className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105">
          View My Work
        </button>
        <button onClick={onHireClick} className="px-8 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-lg shadow-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
          Hire Me
        </button>
      </div>
    </div>
  </section>
));

const ServicesSection = React.forwardRef<HTMLElement, { onHireClick: () => void; }>(({ onHireClick }, ref) => (
  <section id="services" ref={ref} className="py-20 px-4">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Services I Offer</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white/5 backdrop-blur-lg rounded-xl p-6 glow-border group transition-all duration-300 hover:bg-white/10 hover:shadow-2xl hover:shadow-purple-500/20 transform hover:-translate-y-2">
            <div className="flex justify-center mb-4 text-cyan-400 group-hover:text-purple-400 transition-colors">
              {service.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-4">{service.title}</h3>
            <button onClick={onHireClick} className="w-full px-4 py-2 bg-white/10 border border-white/20 text-white font-medium rounded-lg shadow-sm hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100">
              Get Quote
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
));

const ProjectsSection = React.forwardRef<HTMLElement>((props, ref) => (
    <section id="projects" ref={ref} className="py-20 px-4">
        <div className="container mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-fade-in-down">My Projects</h2>
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto animate-fade-in-up">
                A collection of web apps and AI-powered tools I’ve built.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <div
                        key={project.title}
                        className="relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg overflow-hidden group transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-[1.03] hover:border-white/30"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300 blur-2xl`}></div>
                        <div className="relative p-6 flex flex-col items-center text-center h-full">
                            <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">{project.icon}</div>
                            <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                            <p className="text-gray-300 text-sm mb-6 flex-grow">{project.description}</p>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto px-6 py-2 bg-white/10 border border-white/30 rounded-full text-white font-medium transition-all duration-300 ease-in-out group-hover:bg-white/20 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] group-hover:scale-110"
                            >
                                View Live
                            </a>
                        </div>
                    </div>
                ))}
            </div>
            <a href="#" target="_blank" rel="noopener noreferrer" className="inline-block mt-12 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105">
                👉 View Full Portfolio
            </a>
        </div>
    </section>
));

const AboutSection = React.forwardRef<HTMLElement>((props, ref) => (
  <section id="about" ref={ref} className="py-20 px-4">
    <div className="container mx-auto max-w-4xl">
      <div className="bg-black/10 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-2xl glow-border">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Hi, I'm a User</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            — a web developer and AI enthusiast who loves turning ideas into interactive digital experiences. I specialize in creating responsive websites, smart AI chatbots, and automation tools that make your business run smoother.
          </p>
        </div>
      </div>
      <div className="h-px w-1/2 mx-auto mt-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
    </div>
  </section>
));

const ContactSection = React.forwardRef<HTMLElement>((props, ref) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submission
    alert("Form submitted! (This is a demo)");
  };

  return (
    <section id="contact" ref={ref} className="py-20 px-4 relative">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-[10%] w-72 h-72 bg-teal-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[10%] w-72 h-72 bg-pink-600/10 rounded-full filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>
      <div className="container mx-auto max-w-3xl text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Let's Connect</h2>
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-8 glow-border">
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
              <input type="text" id="name" name="name" required className="w-full bg-white/10 border border-white/20 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400" placeholder="Your Name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
              <input type="email" id="email" name="email" required className="w-full bg-white/10 border border-white/20 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400" placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
              <textarea id="message" name="message" rows={4} required className="w-full bg-white/10 border border-white/20 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400" placeholder="How can I help you?"></textarea>
            </div>
            <button type="submit" className="w-full px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105">
              Submit
            </button>
          </form>
          <div className="mt-12 flex justify-center items-center flex-wrap gap-x-8 gap-y-4">
            <a href="#" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"><EmailIcon /> user@example.com</a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"><LinkedInIcon /> LinkedIn</a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"><GitHubIcon /> GitHub</a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"><PortfolioLinkIcon /> Portfolio</a>
          </div>
        </div>
      </div>
    </section>
  );
});

const FloatingButton = () => (
    <a 
        href="#"
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-5 rounded-full shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 flex items-center gap-2"
    >
        <ChatbotIcon /> Let's Talk
    </a>
);

const Footer = () => (
    <footer className="py-6 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} User. All rights reserved.</p>
    </footer>
);

export default function App() {
    const heroRef = useRef<HTMLElement>(null);
    const servicesRef = useRef<HTMLElement>(null);
    const projectsRef = useRef<HTMLElement>(null);
    const aboutRef = useRef<HTMLElement>(null);
    const contactRef = useRef<HTMLElement>(null);

    const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const navLinks = [
        { name: "Home", onClick: () => scrollToSection(heroRef) },
        { name: "Services", onClick: () => scrollToSection(servicesRef) },
        { name: "Projects", onClick: () => scrollToSection(projectsRef) },
        { name: "About", onClick: () => scrollToSection(aboutRef) },
        { name: "Contact", onClick: () => scrollToSection(contactRef) }
    ];

    return (
        <>
            <Navbar navLinks={navLinks} />
            <main>
                <HeroSection ref={heroRef} onWorkClick={() => scrollToSection(projectsRef)} onHireClick={() => scrollToSection(contactRef)} />
                <ServicesSection ref={servicesRef} onHireClick={() => scrollToSection(contactRef)} />
                <ProjectsSection ref={projectsRef} />
                <AboutSection ref={aboutRef} />
                <ContactSection ref={contactRef} />
            </main>
            <FloatingButton />
            <Footer />
        </>
    );
}