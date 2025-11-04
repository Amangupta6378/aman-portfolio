import { motion } from 'framer-motion'

const SpaceBackground = () => {
  const stars = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
  }))

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-black">
      {/* Teal Gradient Orbs - No Blur */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,168,150,0.2) 0%, rgba(0,168,150,0.1) 50%, transparent 70%)',
        }}
      />

      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.2, 0.3, 0.2],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute -bottom-1/4 -right-1/4 w-[900px] h-[900px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,168,150,0.15) 0%, rgba(45,45,45,0.1) 50%, transparent 70%)',
        }}
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/2 w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,168,150,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Floating Planets with Teal Tones */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          rotate: [0, 360],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-20 right-1/4 w-32 h-32 rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #00A896, #007B6E, #005A52)',
          boxShadow: '0 0 60px rgba(0, 168, 150, 0.4), inset -20px -20px 40px rgba(0,0,0,0.5)',
        }}
      />

      <motion.div
        animate={{
          y: [0, 60, 0],
          rotate: [0, -360],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 70,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute bottom-32 left-1/3 w-40 h-40 rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle at 35% 35%, #2D2D2D, #1a1a1a, #000000)',
          boxShadow: '0 0 50px rgba(45, 45, 45, 0.3), inset -25px -25px 50px rgba(0,0,0,0.6)',
        }}
      />

      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 55,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-1/3 left-1/4 w-24 h-24 rounded-full opacity-28"
        style={{
          background: 'radial-gradient(circle at 40% 40%, #E0C097, #C9A972, #A88F5F)',
          boxShadow: '0 0 45px rgba(224, 192, 151, 0.3), inset -15px -15px 35px rgba(0,0,0,0.5)',
        }}
      />

      {/* Asteroid Belt */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`asteroid-${i}`}
          animate={{
            x: ['-100%', '200%'],
            rotate: [0, 720],
          }}
          transition={{
            duration: 40 + i * 5,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 2,
          }}
          className="absolute"
          style={{
            top: `${20 + i * 4}%`,
            width: `${4 + Math.random() * 8}px`,
            height: `${4 + Math.random() * 8}px`,
            background: 'linear-gradient(135deg, #64748b, #475569)',
            borderRadius: '50%',
            opacity: 0.3,
          }}
        />
      ))}

      {/* Twinkling Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bg-white rounded-full"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            boxShadow: `0 0 ${star.size * 3}px rgba(255, 255, 255, 0.9)`,
          }}
        />
      ))}

      {/* Shooting Stars */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`shooting-${i}`}
          initial={{ x: '-10%', y: '10%', opacity: 0 }}
          animate={{
            x: '110%',
            y: '90%',
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: i * 8,
            repeat: Infinity,
            repeatDelay: 10,
            ease: 'linear',
          }}
          className="absolute w-1 h-1 bg-primary"
          style={{
            top: `${10 + i * 30}%`,
            boxShadow: '0 0 15px rgba(0,168,150,0.6), -80px 0 20px rgba(0,168,150,0.2)',
          }}
        />
      ))}

      {/* Distant Teal Galaxy */}
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 100,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-1/4 right-1/3 w-48 h-48 opacity-15"
        style={{
          background: 'radial-gradient(ellipse, rgba(0,168,150,0.3) 0%, rgba(0,168,150,0.1) 30%, transparent 70%)',
          transform: 'rotate(45deg)',
        }}
      />
    </div>
  )
}

export default SpaceBackground
