import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Highstreet Unified Platform',
      role: 'Full Stack Contributor',
      date: 'Jan 2026 - Present',
      description: 'Enterprise unified platform handling analytics, brands, stores, jobs, and notification modules.',
      bullets: [
        'Developed reusable UI components and responsive layouts using React.js and Tailwind CSS.',
        'Contributed to frontend optimization and API integration for improved user experience.',
        'Worked on notification fixes, location filtering, analytics updates, and search-related enhancements.'
      ],
      metrics: [],
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS']
    },
    {
      title: 'Secure User Task Management System',
      role: 'Backend Developer',
      date: 'Academic Project',
      description: 'A secure task management system featuring role-based authentication and robust data encryption.',
      bullets: [
        'Built RESTful APIs to enable efficient task management and CRUD operations.',
        'Integrated Spring Security and JWT authentication to enforce user access control.',
        'Managed relational data schema and transactions using Hibernate and MySQL.'
      ],
      metrics: [],
      tags: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'JWT']
    },
    {
      title: 'AI-Driven Security for Ad-Hoc Networks',
      role: 'Machine Learning & Network Researcher',
      date: 'Jun 2023 - Apr 2024',
      description: 'Designed an AI-driven security framework for MANET-based IoT networks.',
      bullets: [
        'Improved data integrity by 35% and Packet Delivery Ratio (PDR) by 40%.',
        'Developed a machine-learning-based intrusion detection system achieving 98% accuracy in detecting Black Hole Attacks (BHA).',
        'Enhanced the AODV routing protocol, reducing latency by 25%.'
      ],
      metrics: ['35% Data Integrity Boost', '40% PDR Increase', '98% ML Accuracy'],
      tags: ['Python', 'Machine Learning', 'MANET', 'AODV', 'Network Security']
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden flex flex-col group border border-white/5 hover:border-primary/50 transition-all duration-300 shadow-lg"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-sm text-secondary font-medium">{project.role}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="text-xs text-gray-400 flex items-start">
                      <span className="text-primary mr-2 mt-0.5">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                {project.metrics && project.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.metrics.map((metric, i) => (
                      <span key={i} className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs font-bold shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                        {metric}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="px-6 py-4 bg-white/5 border-t border-white/10 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider font-semibold bg-dark-lighter text-gray-300 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
