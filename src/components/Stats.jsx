import { motion } from 'framer-motion'

const Stats = () => {
  const stats = [
    { num: '50+', label: 'Projects Completed', icon: '🚀' },
    { num: '30+', label: 'Happy Clients', icon: '⭐' },
    { num: '5+', label: 'Years Experience', icon: '💎' },
  ]

  return (
    <div className="grid grid-cols-3 gap-4 mt-12">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 + i * 0.1 }}
          whileHover={{ y: -8, scale: 1.05 }}
          className="relative group"
        >
          <div className="p-6 rounded-2xl border-2 border-primary/30 bg-black/40 backdrop-blur-sm hover:border-primary hover:bg-primary/5 transition-all duration-300">
            {/* Icon */}
            <div className="text-4xl mb-3">{stat.icon}</div>
            
            {/* Number */}
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              {stat.num}
            </div>
            
            {/* Label */}
            <div className="text-sm text-gray-400 font-medium">
              {stat.label}
            </div>
          </div>
          
          {/* Glow effect on hover */}
          <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 -z-10" />
        </motion.div>
      ))}
    </div>
  )
}

export default Stats
