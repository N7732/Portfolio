import React from 'react';
import { Code2, Shield, Target, Lightbulb } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Code2 size={24} className="text-primary-500" />,
      title: "Software Development",
      description: "Building responsive, modern, and high-performance applications."
    },
    {
      icon: <Shield size={24} className="text-primary-500" />,
      title: "Cybersecurity",
      description: "Dedicated to learning secure coding practices and protecting digital assets."
    },
    {
      icon: <Target size={24} className="text-primary-500" />,
      title: "Problem Solving",
      description: "Approaching complex challenges with analytical thinking and creativity."
    },
    {
      icon: <Lightbulb size={24} className="text-primary-500" />,
      title: "Impactful Tech",
      description: "Driven by the desire to build technology solutions that make a real difference."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">About Me</h2>
          <div className="w-20 h-1 bg-primary-500 rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 leading-relaxed">
            I am currently in my second year pursuing a degree in Information Technology at the <span className="font-semibold text-gray-800">University of Rwanda</span>. My academic journey is fueled by an deep-seated curiosity about how systems work and how they can be improved.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className="bg-gray-50 border border-gray-100 p-8 rounded-2xl hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
