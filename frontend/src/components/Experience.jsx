import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 max-w-4xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Professional <span className="gradient-text">Experience</span>
        </h2>

        <div className="relative border-l-2 border-primary/30 pl-8 ml-4 md:ml-0">
          <div className="absolute w-12 h-12 bg-dark rounded-full -left-6 top-0 flex items-center justify-center border-2 border-primary text-primary shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <Briefcase size={20} />
          </div>

          <div className="glass p-8 rounded-2xl relative mb-12 hover:border-primary/50 transition-colors">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white">Software Engineer</h3>
                <h4 className="text-lg text-primary font-medium">BRR Software Systems</h4>
              </div>
              <div className="mt-2 md:mt-0 text-gray-400 text-sm font-medium bg-white/5 px-3 py-1 rounded-full inline-block">
                Dec 2025 – Present • Hyderabad
              </div>
            </div>
            
            <ul className="space-y-3 text-gray-300 list-disc list-inside mt-6 marker:text-primary">
              <li>Developed frontend and backend modules using React.js, Node.js, Express.js, and MongoDB.</li>
              <li>Worked on REST API integration, frontend enhancements, and reusable UI component development.</li>
              <li>Implemented responsive UI layouts using React.js, Tailwind CSS, Hooks, and Context API.</li>
              <li>Contributed to analytics-related features including filtering, metadata handling, and UI improvements.</li>
              <li>Worked on location-based filtering and caching improvements to enhance application performance.</li>
              <li>Fixed critical notification issues including duplicate notifications and state management on navigation.</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
