import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    { category: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Java', 'Spring Boot', 'Express.js', 'RESTful APIs'] },
    { category: 'Database & Cloud', items: ['MongoDB', 'MySQL', 'Firebase', 'Redis', 'AWS'] },
    { category: 'Tools & Others', items: ['Git', 'Postman', 'Swagger', 'Agile', 'Performance Optimization'] },
  ];

  return (
    <section id="about" className="py-20 px-4 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glass p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold mb-4 text-white">My Journey</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              I am a Full Stack Developer with hands-on experience in developing and maintaining robust web applications. I specialize in building responsive UIs, integrating REST APIs, and optimizing system performance.
            </p>
            <p className="text-gray-300 leading-relaxed">
              With a strong foundation in the MERN stack and Java Spring Boot, I've successfully delivered features involving real-time notifications, complex search filters, and location-based data. I'm a quick learner driven by problem-solving and collaborative development.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-4 text-white">Technical Arsenal</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((skillGroup, idx) => (
                <div key={idx} className="glass p-5 rounded-xl border-l-4 border-l-primary">
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, i) => (
                      <span key={i} className="text-xs bg-white/5 text-gray-300 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
