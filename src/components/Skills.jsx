import React from 'react';

const Skills = () => {
  const languages = [
    { name: 'HTML', percentage: 90 },
    { name: 'Python', percentage: 80 },
    { name: 'CSS', percentage: 80 },
    { name: 'C#', percentage: 60 },
    { name: 'JavaScript', percentage: 50 },
  ];

  const frameworks = [
    { name: 'Django', percentage: 90 },
    { name: 'React', percentage: 60 },
  ];

  const SkillBar = ({ name, percentage }) => (
    <div className="mb-6 group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-800 font-medium">{name}</span>
        <span className="text-primary-600 font-bold">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className="bg-primary-500 h-3 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary-500 rounded-full mx-auto mb-8"></div>
          <p className="text-lg text-gray-600">
            A comprehensive overview of my technical expertise, continuously growing through academic projects and personal exploration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 max-w-5xl mx-auto">
          {/* Programming Languages */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 text-sm">{"{ }"}</span>
              Programming Languages
            </h3>
            <div className="space-y-2">
              {languages.map((skill, index) => (
                <SkillBar key={index} name={skill.name} percentage={skill.percentage} />
              ))}
            </div>
          </div>

          {/* Frameworks */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 text-sm">{"< />"}</span>
              Frameworks & Libraries
            </h3>
            <div className="space-y-2">
              {frameworks.map((skill, index) => (
                <SkillBar key={index} name={skill.name} percentage={skill.percentage} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
