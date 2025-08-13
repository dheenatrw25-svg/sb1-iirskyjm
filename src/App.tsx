import React, { useState, useEffect } from 'react';
import { Bot, Users, Zap, ArrowRight, MessageCircle, Target, Database, Check, X } from 'lucide-react';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsFormOpen(false);
    // Reset form
    setFormData({ name: '', email: '', company: '', phone: '', message: '' });
  };

  const GlowingOrb = () => (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="relative">
        <div className="w-96 h-96 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-3xl animate-pulse"></div>
        <div className="absolute inset-0 w-96 h-96 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-cyan-500/10 blur-2xl animate-spin-slow"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="grid grid-cols-8 gap-1 opacity-60">
            {Array.from({ length: 64 }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full animate-pulse ${
                  Math.random() > 0.7 ? 'bg-cyan-400' :
                  Math.random() > 0.5 ? 'bg-blue-400' :
                  Math.random() > 0.3 ? 'bg-purple-400' : 'bg-gray-600'
                }`}
                style={{
                  animationDelay: `${i * 50}ms`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const FloatingParticles = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-30 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${10 + Math.random() * 10}s`
          }}
        ></div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <FloatingParticles />
      
      {/* Cursor Glow Effect */}
      <div 
        className="fixed pointer-events-none z-50 w-32 h-32 rounded-full opacity-10 bg-gradient-to-r from-cyan-400 to-blue-400 blur-3xl transition-all duration-300"
        style={{
          left: mousePosition.x - 64,
          top: mousePosition.y - 64
        }}
      ></div>

      {/* Header */}
      <header className="fixed top-0 w-full z-40 backdrop-blur-md bg-black/50 border-b border-gray-800/50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            TRW.AI
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="hover:text-cyan-400 transition-colors duration-300">Features</a>
            <a href="#solutions" className="hover:text-cyan-400 transition-colors duration-300">Solutions</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors duration-300">Contact</a>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-2 rounded-full hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 transform hover:scale-105"
          >
            [ BOOK CALL ]
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <GlowingOrb />
        <div className="container mx-auto px-6 text-center z-10">
          <div className="mb-6 text-sm font-mono text-cyan-400 tracking-widest animate-fade-in">
            COMING SOON
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-none animate-fade-in-up">
            <span className="block">AUTOMATE</span>
            <span className="block">YOUR</span>
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              FUTURE
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto animate-fade-in-up delay-300">
            Revolutionary AI automation solutions for modern businesses. 
            Transform your operations with intelligent chat agents, advanced lead generation, and seamless CRM integrations.
          </p>
          <button
            onClick={() => setIsFormOpen(true)}
            className="group relative inline-flex items-center px-8 py-4 text-lg font-semibold rounded-full border-2 border-cyan-500 hover:border-cyan-400 transition-all duration-300 animate-fade-in-up delay-500"
          >
            <span className="relative z-10 flex items-center">
              JOIN THE REVOLUTION
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                AI-POWERED
              </span>
              <br />
              SOLUTIONS
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Cutting-edge technology that transforms how you engage customers, generate leads, and manage relationships.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl border border-gray-800 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105 bg-gray-900/20 backdrop-blur-sm">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                AI Chat Agents
              </h3>
              <p className="text-gray-400 mb-6">
                Intelligent conversational AI that understands context, handles complex queries, and provides 24/7 customer support.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Natural language processing
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Multi-platform integration
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Real-time learning
                </li>
              </ul>
            </div>

            <div className="group p-8 rounded-2xl border border-gray-800 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105 bg-gray-900/20 backdrop-blur-sm">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                Lead Generation
              </h3>
              <p className="text-gray-400 mb-6">
                Advanced AI algorithms that identify, qualify, and nurture leads automatically, maximizing your conversion rates.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Predictive analytics
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Automated nurturing
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Performance tracking
                </li>
              </ul>
            </div>

            <div className="group p-8 rounded-2xl border border-gray-800 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105 bg-gray-900/20 backdrop-blur-sm">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                CRM Integration
              </h3>
              <p className="text-gray-400 mb-6">
                Seamless integration with your existing CRM systems, ensuring data consistency and workflow optimization.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Universal compatibility
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Data synchronization
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-cyan-400 mr-2" />
                  Custom workflows
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            READY TO
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              TRANSFORM?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Schedule a consultation with our AI automation experts and discover how TRW.AI can revolutionize your business operations.
          </p>
          <button
            onClick={() => setIsFormOpen(true)}
            className="group relative inline-flex items-center px-12 py-4 text-xl font-bold rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-cyan-500/25"
          >
            <span className="relative z-10 flex items-center">
              BOOK YOUR CALL NOW
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4 md:mb-0">
              TRW.AI
            </div>
            <div className="text-sm text-gray-500 font-mono">
              TRW.AI [C] 2025. ALL RIGHTS RESERVED. FUTURE-READY AI AUTOMATION SOLUTIONS.
            </div>
          </div>
        </div>
      </footer>

      {/* Booking Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 w-full max-w-md relative">
            <button
              onClick={() => setIsFormOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-300"
            >
              <X className="w-6 h-6" />
            </button>
            
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Book Your Consultation
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors duration-300"
              />
              
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors duration-300"
              />
              
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors duration-300"
              />
              
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors duration-300"
              />
              
              <textarea
                name="message"
                placeholder="Tell us about your automation needs..."
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors duration-300 resize-none"
              ></textarea>
              
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Schedule Consultation
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;