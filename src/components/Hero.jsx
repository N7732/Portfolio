import React from 'react';
import { Download, Github, Mail, Linkedin } from 'lucide-react';
import cvFile from '../Nshimyumuremyi Olivier Curriculum Vitae.pdf';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-center md:text-left relative">
          {/* Animated Bcd Background Image specifically occupying the text space */}
          <div className="absolute -inset-6 md:-inset-12 overflow-hidden -z-10 rounded-3xl">
            <div 
              className="w-full h-full bg-cover bg-center bg-no-repeat animate-slow-pulse-zoom"
              style={{ backgroundImage: 'url("/Bcd.png")' }}
            ></div>
            {/* White overlay to make black text clear */}
            <div className="absolute inset-0 bg-white/70"></div>
          </div>

          <p className="text-black font-semibold mb-2 tracking-wide uppercase">Hello, I'm</p>
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-6 leading-tight">
            NSHIMYUMUREMYI Olivier
          </h1>
          <h2 className="text-xl md:text-2xl text-black mb-6 font-light">
            <span className="font-medium text-black">IT Student</span> | <span className="font-medium text-black">Software Developer</span> | <span className="font-medium text-black">Cybersecurity Enthusiast</span>
          </h2>
          <p className="text-black max-w-lg mx-auto md:mx-0 mb-10 leading-relaxed font-medium">
            I am a passionate third-year Information Technology student at the University of Rwanda, dedicated to building clean, efficient, and secure software solutions.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a href={cvFile} download="Nshimyumuremyi Olivier Curriculum Vitae.pdf" className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-full font-medium transition-transform transform hover:-translate-y-1 shadow-lg shadow-primary-600/30">
              <Download size={20} /> Download CV
            </a>
            <a href="https://github.com/N7732" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-full font-medium transition-transform transform hover:-translate-y-1 shadow-lg shadow-gray-900/30">
              <Github size={20} /> Visit GitHub
            </a>
            <a href="https://linkedin.com/in/nshimyumuremyi-olivier-8909593a9/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#0077b5] hover:bg-[#005582] text-white px-6 py-3 rounded-full font-medium transition-transform transform hover:-translate-y-1 shadow-lg shadow-blue-900/30">
              <Linkedin size={20} /> LinkedIn
            </a>
            <a href="#contact" className="flex items-center gap-2 border-2 border-primary-600 text-primary-600 hover:bg-primary-50 px-6 py-3 rounded-full font-medium transition-transform transform hover:-translate-y-1">
              <Mail size={20} /> Contact Me
            </a>
          </div>
        </div>

        <div className="flex-1 w-full max-w-md">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-400 to-green-300 rounded-3xl transform rotate-6 scale-105 opacity-50"></div>
            <div className="relative bg-white rounded-3xl p-2 shadow-2xl border border-gray-100 transform transition-transform hover:-translate-y-2 duration-500">
              {/* Replace public/profile.png with the actual image */}
              <img
                src="/profile.png"
                alt="NSHIMYUMUREMYI Olivier"
                className="w-full h-[450px] object-cover rounded-2xl"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://ui-avatars.com/api/?name=NSHIMYUMUREMYI+Olivier&background=e2e8f0&color=64748b&size=800";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
