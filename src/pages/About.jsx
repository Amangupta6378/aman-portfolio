import { motion } from 'framer-motion'
import { Palette, Lightbulb, Target, Award } from 'lucide-react'

const About = () => {
  const tools = [
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Canva',
    'Figma',
    'Adobe InDesign',
    'CorelDRAW',
  ]

  const skills = [
    { name: 'Branding', level: 95 },
    { name: 'Visual Identity', level: 90 },
    { name: 'UI/UX Design', level: 85 },
    { name: 'Print Design', level: 92 },
    { name: 'Typography', level: 88 },
    { name: 'Illustration', level: 80 },
  ]

  const timeline = [
    {
      year: '2019',
      title: 'Started My Journey',
      description: 'Began exploring graphic design and visual communication',
    },
    {
      year: '2020',
      title: 'Freelance Designer',
      description: 'Started taking on client projects and building portfolio',
    },
    {
      year: '2021',
      title: 'Brand Identity Specialist',
      description: 'Focused on creating comprehensive brand identities',
    },
    {
      year: '2022',
      title: 'International Clients',
      description: 'Expanded reach to work with clients worldwide',
    },
    {
      year: '2024',
      title: 'Creative Director',
      description: 'Leading design projects and mentoring junior designers',
    },
  ]

  const values = [
    {
      icon: Palette,
      title: 'Creative Excellence',
      description: 'Pushing boundaries to create unique and memorable designs',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Staying ahead of trends while maintaining timeless appeal',
    },
    {
      icon: Target,
      title: 'Strategic Thinking',
      description: 'Every design decision serves a purpose and tells a story',
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'Delivering polished, professional work that exceeds expectations',
    },
  ]

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-poppins font-bold mb-6">
            About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-xl text-text-dark/70 dark:text-text-light/70 max-w-3xl mx-auto">
            A passionate graphic designer dedicated to creating visual experiences that inspire and connect
          </p>
        </motion.div>

        {/* Bio Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4">🎨</div>
                  <p className="text-2xl font-poppins font-semibold">Aman Gupta</p>
                  <p className="text-primary">Graphic Designer</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-poppins font-bold mb-6">My Story</h2>
              <div className="space-y-4 text-text-dark/80 dark:text-text-light/80">
                <p>
                  Hello! I'm Aman Gupta, a graphic designer with a passion for creating visually stunning
                  and strategically effective designs. With over 5 years of experience, I've had the
                  privilege of working with diverse clients from around the world.
                </p>
                <p>
                  My design philosophy centers around the belief that great design is not just about
                  aesthetics—it's about communication, emotion, and purpose. Every project is an opportunity
                  to tell a unique story and create meaningful connections between brands and their audiences.
                </p>
                <p>
                  I specialize in branding, visual identity, and UI design, combining creativity with
                  strategic thinking to deliver solutions that not only look beautiful but also drive results.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Core Values */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-poppins font-bold text-center mb-12">Design Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="p-6 bg-white dark:bg-secondary rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <value.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-poppins font-semibold mb-2">{value.title}</h3>
                <p className="text-text-dark/70 dark:text-text-light/70">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-poppins font-bold text-center mb-12">Skills & Expertise</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-primary">{skill.level}%</span>
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Tools */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-poppins font-bold text-center mb-12">Tools I Use</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.1 }}
                className="px-6 py-3 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full font-medium"
              >
                {tool}
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-poppins font-bold text-center mb-12">Experience Timeline</h2>
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative pl-8 pb-12 border-l-2 border-primary last:pb-0"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-primary rounded-full -translate-x-[9px]" />
                <div className="bg-white dark:bg-secondary p-6 rounded-xl shadow-lg">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-2">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-poppins font-bold mb-2">{item.title}</h3>
                  <p className="text-text-dark/70 dark:text-text-light/70">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default About
