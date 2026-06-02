import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const educationList = [
    {
      institution: 'Anurag College of Engineering and Technology',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      score: 'CGPA: 7.58',
      location: 'Kodad',
      year: '2024'
    },
    {
      institution: 'Model Junior College',
      degree: 'Intermediate (12th Grade)',
      score: 'CGPA: 7.12',
      location: 'Ambam',
      year: '2020'
    },
    {
      institution: 'Z.P. High School',
      degree: 'Secondary Education (10th Grade)',
      score: 'CGPA: 9.2',
      location: 'Jakhora',
      year: '2018'
    }
  ];

  return (
    <section id="education" className="py-20 px-4 max-w-4xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Educational <span className="gradient-text">Background</span>
        </h2>

        <div className="relative border-l-2 border-secondary/30 pl-8 ml-4 md:ml-0 space-y-12">
          {educationList.map((edu, index) => (
            <div key={index} className="relative">
              <div className="absolute w-12 h-12 bg-dark rounded-full -left-[56px] top-0 flex items-center justify-center border-2 border-secondary text-secondary shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                <GraduationCap size={20} />
              </div>

              <div className="glass p-8 rounded-2xl relative hover:border-secondary/50 transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{edu.institution}</h3>
                    <h4 className="text-md text-secondary font-medium">{edu.degree}</h4>
                  </div>
                  <div className="mt-4 md:mt-0 text-gray-400 text-sm font-medium bg-white/5 px-3 py-1 rounded-full inline-block whitespace-nowrap">
                    {edu.year} • {edu.location}
                  </div>
                </div>
                <div className="text-gray-300 font-semibold bg-dark-lighter inline-block px-3 py-1 rounded mt-2 border border-white/5">
                  {edu.score}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
