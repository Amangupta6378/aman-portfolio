import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [clicks, setClicks] = useState([])

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleClick = (e) => {
      const newClick = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      }
      setClicks(prev => [...prev, newClick])
      
      setTimeout(() => {
        setClicks(prev => prev.filter(click => click.id !== newClick.id))
      }, 1000)
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    window.addEventListener('mousemove', updatePosition)
    window.addEventListener('click', handleClick)

    const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, textarea')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    return () => {
      window.removeEventListener('mousemove', updatePosition)
      window.removeEventListener('click', handleClick)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [])

  return (
    <>
      {/* Main Cursor - Glowing Teal Orb */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: position.x - 10,
          y: position.y - 10,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: 'spring', damping: 15, stiffness: 300, mass: 0.1 }}
      >
        <div className="relative w-5 h-5">
          <div className="absolute inset-0 rounded-full bg-primary opacity-60" />
          <div className="absolute inset-0 rounded-full bg-white" style={{ width: '8px', height: '8px', margin: '6px' }} />
        </div>
      </motion.div>

      {/* Outer Ring */}
      <motion.div
        className="fixed pointer-events-none z-[9998] w-10 h-10 border-2 border-primary/60 rounded-full"
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: isHovering ? 1.8 : 1,
          rotate: isHovering ? 180 : 0,
        }}
        transition={{ type: 'spring', damping: 12, stiffness: 300 }}
      />

      {/* Click Ripple Effects */}
      <AnimatePresence>
        {clicks.map((click) => (
          <motion.div
            key={click.id}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="fixed pointer-events-none z-[9997] w-20 h-20 rounded-full border-4 border-primary"
            style={{
              left: click.x - 40,
              top: click.y - 40,
            }}
          />
        ))}
      </AnimatePresence>

      {/* Click Particle Explosions */}
      <AnimatePresence>
        {clicks.map((click) => (
          <>
            {[...Array(8)].map((_, i) => {
              const angle = (i * 360) / 8
              const distance = 50
              return (
                <motion.div
                  key={`${click.id}-${i}`}
                  initial={{ 
                    x: click.x, 
                    y: click.y,
                    scale: 1,
                    opacity: 1 
                  }}
                  animate={{ 
                    x: click.x + Math.cos((angle * Math.PI) / 180) * distance,
                    y: click.y + Math.sin((angle * Math.PI) / 180) * distance,
                    scale: 0,
                    opacity: 0 
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="fixed pointer-events-none z-[9997] w-2 h-2 rounded-full bg-primary"
                />
              )
            })}
          </>
        ))}
      </AnimatePresence>
    </>
  )
}

export default CustomCursor
