import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Cpu, 
  Database, 
  MessageSquare, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronRight, 
  Search, 
  Zap, 
  ShieldCheck,
  Globe,
  Users,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Aviara Connect', href: '#connect' },
    { name: 'Services', href: '#services' },
    { name: 'Blog', href: '#blog' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Brain className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">Aviara<span className="text-indigo-600">Labs</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">
                {link.name}
              </a>
            ))}
            <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
              Book a Free Call
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full mt-4 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold">
                Book a Free Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-indigo-50 text-indigo-700 text-sm font-bold mb-6 tracking-wide uppercase">
            The Future of Enterprise Intelligence
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight leading-[1.1]">
            We Build AI Co-Pilots <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              for Modern SMBs
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            Aviara Labs specializes in consulting, designing, and developing generative AI solutions that centralize your data and automate complex workflows.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group">
              Explore Aviara Connect <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
              View Our Services
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-20 relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white p-2">
            <img 
              src="https://placehold.co/1200x600/f8fafc/6366f1?text=Aviara+Connect+Dashboard+Interface" 
              alt="Aviara Connect Platform" 
              className="w-full rounded-xl"
            />
          </div>
          {/* Floating elements */}
          <div className="absolute -top-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden lg:block">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg"><ShieldCheck className="text-green-600" /></div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">Security</p>
                <p className="text-sm font-bold text-slate-900">Enterprise Grade</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden lg:block">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg"><Zap className="text-indigo-600" /></div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">Performance</p>
                <p className="text-sm font-bold text-slate-900">99.9% Uptime</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Centralize Data",
      desc: "Move from chaos to clarity by centralizing fragmented data for better decision-making.",
      icon: <Database className="w-6 h-6" />,
      color: "bg-blue-500"
    },
    {
      title: "AI Co-Pilots",
      desc: "Custom conversational agents designed to handle your specific business logic and knowledge.",
      icon: <MessageSquare className="w-6 h-6" />,
      color: "bg-indigo-500"
    },
    {
      title: "Intelligent Search",
      desc: "Advanced NLP-powered search that finds information faster and smarter across your ecosystem.",
      icon: <Search className="w-6 h-6" />,
      color: "bg-purple-500"
    },
    {
      title: "Computer Vision",
      desc: "Automated image identification and processing systems for modern digital workflows.",
      icon: <Cpu className="w-6 h-6" />,
      color: "bg-pink-500"
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Generative AI Services & Solutions</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">We bridge the gap between complex AI research and practical business applications.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all"
            >
              <div className={`${f.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6`}>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AviaraConnect = () => {
  return (
    <section id="connect" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6">
              <Globe size={16} /> Flagship Product
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Aviara Connect: Your Organization's <span className="text-indigo-600">Knowledge Brain</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Aviara Connect is an AI Intelligence Platform designed to solve the "knowledge management face" of organizations. It allows your data to work together safely and contextually.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Model Context Protocol (MCP) Support",
                "Agent-to-Agent (A2A) Communication",
                "Seamless OpenAI & Google DeepMind Integration",
                "Enterprise-grade Data Privacy & Security"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-indigo-500" size={20} />
                  {item}
                </li>
              ))}
            </ul>
            
            <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
              Learn More About Connect <ChevronRight size={20} />
            </button>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="bg-gradient-to-br from-indigo-600 to-blue-500 rounded-3xl p-1 shadow-2xl">
              <div className="bg-white rounded-[1.4rem] overflow-hidden">
                <img 
                  src="https://placehold.co/600x500/f1f5f9/475569?text=Aviara+Connect+Architecture" 
                  alt="Aviara Connect Architecture" 
                  className="w-full"
                />
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-100 rounded-full" />
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-slate-50 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Aviara Labs' commitment to performance best practices and unmatched user interface design is truly impressive.",
      author: "Sarah Jenkins",
      role: "Founder, Web Infrastructure Co.",
      img: "https://placehold.co/100x100/indigo/white?text=SJ"
    },
    {
      quote: "The AI co-pilot they built for our team has completely transformed how we handle internal knowledge management.",
      author: "David Chen",
      role: "Director of Engineering",
      img: "https://placehold.co/100x100/blue/white?text=DC"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Trusted by Industry Leaders</h2>
          <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-slate-800/50 p-10 rounded-3xl border border-slate-700 relative">
              <div className="absolute -top-6 left-10">
                <img src={t.img} alt={t.author} className="w-12 h-12 rounded-full border-4 border-slate-900" />
              </div>
              <p className="text-xl italic text-slate-300 mb-6 leading-relaxed">"{t.quote}"</p>
              <div>
                <p className="font-bold text-white">{t.author}</p>
                <p className="text-indigo-400 text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BlogSection = () => {
  const posts = [
    {
      title: "Centralize Data for Better Decision Making",
      category: "Technology",
      date: "Oct 12, 2023",
      img: "https://placehold.co/600x400/1e293b/ffffff?text=Data+Centralization"
    },
    {
      title: "The Future of Work: AI Agents & MCP",
      category: "Deep Learning",
      date: "Nov 05, 2023",
      img: "https://placehold.co/600x400/4338ca/ffffff?text=AI+Agents"
    },
    {
      title: "Building Scalable LLM Architectures",
      category: "AI Search",
      date: "Dec 01, 2023",
      img: "https://placehold.co/600x400/0ea5e9/ffffff?text=LLM+Architecture"
    }
  ];

  return (
    <section id="blog" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Knowledge Hub</h2>
            <p className="text-slate-600">Insights on NLP, LLMs, and the future of AI.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-indigo-600 font-bold hover:gap-3 transition-all">
            View All Articles <ArrowRight size={20} />
          </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden mb-6 aspect-video relative">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-indigo-600 uppercase">
                  {post.category}
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-2">{post.date}</p>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">
                {post.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
                <Brain className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-slate-900">Aviara Labs</span>
            </div>
            <p className="text-slate-600 mb-6 max-w-xs">
              Building the next generation of intelligent systems for enterprises and SMBs.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                <ExternalLink size={18} />
              </div>
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                <Users size={18} />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Product</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#" className="hover:text-indigo-600">Aviara Connect</a></li>
              <li><a href="#" className="hover:text-indigo-600">AI Search</a></li>
              <li><a href="#" className="hover:text-indigo-600">Integrations</a></li>
              <li><a href="#" className="hover:text-indigo-600">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Services</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#" className="hover:text-indigo-600">AI Consulting</a></li>
              <li><a href="#" className="hover:text-indigo-600">LLM Development</a></li>
              <li><a href="#" className="hover:text-indigo-600">Computer Vision</a></li>
              <li><a href="#" className="hover:text-indigo-600">Custom Agents</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Company</h4>
            <ul className="space-y-4 text-slate-600">
              <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-600">Blog</a></li>
              <li><a href="#" className="hover:text-indigo-600">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-600">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© 2024 Aviara Labs. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-900">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const CTA = () => {
  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-600 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-64 h-64 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-[-20%] right-[-10%] w-64 h-64 bg-white rounded-full blur-3xl" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to transform your data?</h2>
          <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto">
            Join the forward-thinking companies using Aviara Labs to build the future of intelligent work.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-indigo-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all">
              Book a Free Call
            </button>
            <button className="bg-indigo-700 text-white border border-indigo-400 px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-800 transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <AviaraConnect />
        <Testimonials />
        <BlogSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}