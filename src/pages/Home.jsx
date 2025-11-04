import { motion } from 'framer-motion'
import { ArrowRight, Code, Palette, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Stats from '../components/Stats'
import amanImage from '../assets/aman.jpg'

/**
 * The Home component is the landing page of the website. It displays a hero section with the developer's name, a brief description, and a call-to-action button to explore their featured work. The right side of the hero section displays a floating profile image along with orbiting rings and floating icons. Below the hero section is a featured work section that displays three projects with their respective images, titles, and descriptions.
 */
const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Split Screen */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-12 items-center py-20">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 mb-6"
            >
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Available for Projects</span>
            </motion.div>

            {/* Name - Large and Clear with Shimmer Effect */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight relative"
            >
              <span className="block relative">
                <span className="relative z-10 bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
                  AMAN GUPTA
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-xl"></span>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center space-x-3 mb-6"
            >
              <div className="flex items-center space-x-2">
                <Palette className="w-6 h-6 text-primary" />
                <span className="text-xl text-gray-300">Graphic Designer</span>
              </div>
              <span className="text-gray-600">•</span>
              <div className="flex items-center space-x-2">
                <Code className="w-6 h-6 text-accent" />
                <span className="text-xl text-gray-300">Creative Director</span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-gray-400 mb-8 max-w-xl leading-relaxed"
            >
              Transforming ideas into stunning visual experiences. Specializing in branding, UI/UX design, and creative direction.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link to="/gallery">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0, 168, 150, 0.6)' }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-4 bg-gradient-to-r from-primary to-accent rounded-full font-semibold flex items-center space-x-2 cosmic-glow-intense"
                >
                  <span>Explore Work</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/10 transition-all"
                >
                  Let's Connect
                </motion.button>
              </Link>
            </motion.div>

            {/* Stats */}
            <Stats />
          </motion.div>

          {/* Right Side - Your Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            {/* Orbiting Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-96 h-96 rounded-full border-2 border-dashed border-primary/30"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[450px] h-[450px] rounded-full border-2 border-dashed border-primary/20"
            />

            {/* Profile Image Container */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <div className="relative w-80 h-80 rounded-full p-1 bg-gradient-to-r from-primary to-accent cosmic-glow-intense">
                <div className="w-full h-full rounded-full overflow-hidden bg-black">
                  <img
                    src={amanImage}
                    alt="Aman Gupta"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating Icons */}
              {[
                { Icon: Sparkles, pos: 'top-0 right-10', delay: 0, color: 'text-accent' },
                { Icon: Code, pos: 'bottom-10 left-0', delay: 0.5, color: 'text-primary' },
                { Icon: Palette, pos: 'top-10 left-10', delay: 1, color: 'text-primary' },
              ].map(({ Icon, pos, delay, color }, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -10, 0], rotate: [0, 180, 360] }}
                  transition={{ duration: 3, delay, repeat: Infinity, ease: 'easeInOut' }}
                  className={`absolute ${pos} w-16 h-16 bg-black/40 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-primary/20`}
                >
                  <Icon className={`w-8 h-8 ${color}`} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center space-y-2"
          >
            <span className="text-xs text-gray-500">Scroll</span>
            <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-primary rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Work Section */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold space-gradient bg-clip-text text-transparent mb-4">
              Featured Work
            </h2>
            <p className="text-xl text-gray-500">Recent projects</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: 'Brand Identity', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700' },
              { title: 'UI/UX Design', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700' },
              { title: 'Visual Direction', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=700' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="group relative cursor-pointer"
              >
                <div className="aspect-square rounded-3xl overflow-hidden cosmic-glow">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-8 left-8">
                      <h3 className="text-3xl font-bold text-white mb-2">{item.title}</h3>
                      <div className="flex items-center text-primary">
                        <span className="text-sm">View Project</span>
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
