import { motion } from 'framer-motion'
import { Paintbrush, Layout, Sparkles, Image, FileText, Palette } from 'lucide-react'
import { Link } from 'react-router-dom'

const Services = () => {
  const services = [
    {
      icon: Paintbrush,
      title: 'Branding & Identity',
      description: 'Complete brand identity systems including logos, color palettes, typography, and brand guidelines.',
      features: ['Logo Design', 'Brand Strategy', 'Visual Guidelines', 'Brand Collateral'],
      gradient: 'from-primary/20 to-accent/20',
    },
    {
      icon: Layout,
      title: 'UI/UX Design',
      description: 'User-centered interface designs that combine aesthetics with functionality for digital products.',
      features: ['Web Design', 'Mobile App UI', 'Wireframing', 'Prototyping'],
      gradient: 'from-accent/20 to-primary/20',
    },
    {
      icon: Sparkles,
      title: 'Visual Identity',
      description: 'Cohesive visual systems that strengthen brand recognition across all touchpoints.',
      features: ['Style Guides', 'Icon Sets', 'Pattern Design', 'Brand Assets'],
      gradient: 'from-primary/20 to-accent/20',
    },
    {
      icon: Image,
      title: 'Social Media Design',
      description: 'Eye-catching social media graphics and templates optimized for engagement.',
      features: ['Post Templates', 'Story Graphics', 'Ad Creatives', 'Content Planning'],
      gradient: 'from-accent/20 to-primary/20',
    },
    {
      icon: FileText,
      title: 'Print Design',
      description: 'Professional print materials from business cards to large format designs.',
      features: ['Business Cards', 'Brochures', 'Posters', 'Packaging'],
      gradient: 'from-primary/20 to-accent/20',
    },
    {
      icon: Palette,
      title: 'Illustration',
      description: 'Custom illustrations and graphics that add unique character to your brand.',
      features: ['Digital Illustration', 'Icon Design', 'Infographics', 'Character Design'],
      gradient: 'from-accent/20 to-primary/20',
    },
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'Understanding your vision, goals, and target audience',
    },
    {
      step: '02',
      title: 'Research',
      description: 'Analyzing competitors and industry trends',
    },
    {
      step: '03',
      title: 'Concept',
      description: 'Developing initial design concepts and directions',
    },
    {
      step: '04',
      title: 'Design',
      description: 'Creating refined designs with attention to detail',
    },
    {
      step: '05',
      title: 'Review',
      description: 'Gathering feedback and making revisions',
    },
    {
      step: '06',
      title: 'Delivery',
      description: 'Providing final files and documentation',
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
            My <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-text-dark/70 dark:text-text-light/70 max-w-3xl mx-auto">
            Comprehensive design solutions tailored to elevate your brand and captivate your audience
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-white dark:bg-secondary rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
              
              {/* Content */}
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6"
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-poppins font-bold mb-4">{service.title}</h3>
                <p className="text-text-dark/70 dark:text-text-light/70 mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-poppins font-bold text-center mb-4">
            My Design Process
          </h2>
          <p className="text-lg text-text-dark/70 dark:text-text-light/70 text-center mb-12 max-w-2xl mx-auto">
            A structured approach that ensures exceptional results from concept to completion
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                      <span className="text-2xl font-poppins font-bold text-white">{item.step}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-poppins font-bold mb-2">{item.title}</h3>
                    <p className="text-text-dark/70 dark:text-text-light/70">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-12"
        >
          <h2 className="text-3xl font-poppins font-bold mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-text-dark/70 dark:text-text-light/70 mb-8 max-w-2xl mx-auto">
            Let's collaborate to create something amazing that brings your vision to life
          </p>
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow"
            >
              Get in Touch
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default Services
