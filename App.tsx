
import React, { useState, useEffect } from 'react';
import { PROJECTS, SERVICES, PRD_CONTENT } from './constants';
import { chatWithGemini } from './services/gemini';
import { 
  Code, 
  Cloud, 
  Database, 
  Send, 
  MessageSquare, 
  X, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail,
  Info
} from 'lucide-react';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isPrdOpen, setIsPrdOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Hi! I\'m Alex\'s AI assistant. Ask me anything about his work, stack, or availability!' }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;
    
    const userMsg = userInput;
    setUserInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const response = await chatWithGemini(userMsg);
    setChatMessages(prev => [...prev, { role: 'bot', text: response }]);
    setIsTyping(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold">A</div>
              <span className="font-bold text-xl tracking-tight hidden sm:block">ALEX.DEV</span>
            </div>
            <div className="flex space-x-8 text-sm font-medium">
              <a href="#services" className="hover:text-indigo-400 transition-colors">Services</a>
              <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
              <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-12">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-6">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Available for Q1 2024 Projects
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
                Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">resilient digital products</span> for the modern web.
              </h1>
              <p className="text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">
                I help startups and brands design, build, and scale high-performance full-stack applications with a focus on clean code and user experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/20 flex items-center">
                  Get in Touch <ArrowRight className="ml-2 w-4 h-4" />
                </a>
                <button 
                  onClick={() => setIsPrdOpen(true)}
                  className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-xl font-semibold transition-all border border-slate-700 flex items-center"
                >
                  <Info className="mr-2 w-4 h-4" /> Project PRD
                </button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-cyan-600/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center space-x-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="mono text-sm text-slate-400 space-y-2">
                  <p><span className="text-indigo-400">const</span> <span className="text-cyan-400">developer</span> = &#123;</p>
                  <p className="pl-4">name: <span className="text-emerald-400">'Alex Rivera'</span>,</p>
                  <p className="pl-4">role: <span className="text-emerald-400">'Senior Full-Stack Developer'</span>,</p>
                  <p className="pl-4 text-slate-500">// Specialized in React, Node, and Cloud</p>
                  <p className="pl-4">coffeeLevel: <span className="text-orange-400">Infinity</span>,</p>
                  <p className="pl-4">status: <span className="text-emerald-400">'Building the Future'</span></p>
                  <p>&#125;;</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-900">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Core Services</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Specialized technical solutions tailored to your business goals.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-indigo-500/50 transition-all group">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  {service.icon === 'code' && <Code />}
                  {service.icon === 'cloud' && <Cloud />}
                  {service.icon === 'database' && <Database />}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-900">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4">Selected Work</h2>
              <p className="text-slate-400 max-w-xl">A glimpse into high-impact projects delivered for global clients.</p>
            </div>
            <a href="#" className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors flex items-center">
              View all on GitHub <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <div key={project.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-900">
          <div className="bg-gradient-to-b from-indigo-900/10 to-transparent border border-indigo-500/20 rounded-3xl p-8 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl font-bold mb-6">Let's discuss your next project.</h2>
                <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                  I'm always open to discussing new opportunities, technical hurdles, or how I can help bring your vision to life.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400"><Mail className="w-5 h-5" /></div>
                    <span className="text-slate-300">hello@alexrivera.dev</span>
                  </div>
                  <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-all"><Github className="w-5 h-5" /></a>
                    <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-all"><Linkedin className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>
              <div>
                {formStatus === 'success' ? (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                      <Send className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-slate-400">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                    <button onClick={() => setFormStatus('idle')} className="mt-8 text-indigo-400 hover:text-indigo-300 font-medium">Send another message</button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                        <input required type="text" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all" placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                        <input required type="email" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all" placeholder="john@company.com" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Service</label>
                      <select className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all">
                        <option>Full-Stack Development</option>
                        <option>Cloud Infrastructure</option>
                        <option>API Design</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                      <textarea required rows={4} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all" placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button 
                      type="submit" 
                      disabled={formStatus === 'sending'}
                      className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 text-white rounded-xl font-bold transition-all flex items-center justify-center"
                    >
                      {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                      <Send className="ml-2 w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-900 text-center">
        <p className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} Alex Rivera. Crafted with precision and passion.</p>
      </footer>

      {/* AI Assistant Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        {isChatOpen ? (
          <div className="w-80 sm:w-96 h-[500px] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            <div className="p-4 bg-indigo-600 flex justify-between items-center text-white">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="font-bold text-sm">Portfolio Assistant</span>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-br-none' 
                      : 'bg-slate-800 text-slate-200 rounded-bl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 text-slate-400 px-4 py-2 rounded-2xl rounded-bl-none text-sm flex items-center space-x-1">
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce [animation-delay:0.2s]">.</span>
                    <span className="animate-bounce [animation-delay:0.4s]">.</span>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-slate-800 bg-slate-900">
              <div className="relative">
                <input 
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about Alex's skills..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
                <button 
                  onClick={handleSendMessage}
                  className="absolute right-2 top-1.5 p-1 text-indigo-400 hover:text-indigo-300"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="w-14 h-14 bg-indigo-600 rounded-full shadow-lg shadow-indigo-600/40 flex items-center justify-center text-white hover:bg-indigo-700 transition-all hover:scale-110 active:scale-95"
          >
            <MessageSquare className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* PRD Modal */}
      {isPrdOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsPrdOpen(false)}></div>
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="sticky top-0 p-6 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold">Product Requirements (PRD)</h2>
              <button onClick={() => setIsPrdOpen(false)} className="p-2 hover:bg-slate-800 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-8 space-y-8">
              <section>
                <h3 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">Overview</h3>
                <p className="text-slate-300 leading-relaxed">{PRD_CONTENT.overview}</p>
              </section>
              
              <section>
                <h3 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">Target Users</h3>
                <p className="text-slate-300 leading-relaxed">{PRD_CONTENT.targetUsers}</p>
              </section>

              <section>
                <h3 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">Problem Statement</h3>
                <p className="text-slate-300 leading-relaxed">{PRD_CONTENT.problemStatement}</p>
              </section>

              <div className="grid sm:grid-cols-2 gap-8">
                <section>
                  <h3 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">Goals</h3>
                  <ul className="space-y-2">
                    {PRD_CONTENT.goals.map((g, i) => (
                      <li key={i} className="flex items-start text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-2 shrink-0"></span>
                        {g}
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {PRD_CONTENT.keyFeatures.map((f, i) => (
                      <li key={i} className="flex items-start text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 mr-2 shrink-0"></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section>
                <h3 className="text-indigo-400 font-bold uppercase text-xs tracking-widest mb-3">User Stories</h3>
                <div className="space-y-3">
                  {PRD_CONTENT.userStories.map((s, i) => (
                    <div key={i} className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 italic text-slate-300 text-sm">
                      "{s}"
                    </div>
                  ))}
                </div>
              </section>

              <div className="grid sm:grid-cols-2 gap-8">
                <section>
                  <h3 className="text-emerald-400 font-bold uppercase text-xs tracking-widest mb-3">In Scope</h3>
                  <ul className="space-y-2">
                    {PRD_CONTENT.scopeIn.map((item, i) => (
                      <li key={i} className="text-xs text-slate-400 flex items-center">
                        <span className="w-1 h-1 bg-emerald-500 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3 className="text-red-400 font-bold uppercase text-xs tracking-widest mb-3">Out of Scope</h3>
                  <ul className="space-y-2">
                    {PRD_CONTENT.scopeOut.map((item, i) => (
                      <li key={i} className="text-xs text-slate-400 flex items-center">
                        <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
            <div className="p-6 border-t border-slate-800 bg-slate-900/50">
              <button 
                onClick={() => setIsPrdOpen(false)}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold transition-all"
              >
                Close Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
