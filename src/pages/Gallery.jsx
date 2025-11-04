import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, ExternalLink } from 'lucide-react'

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const categories = ['All', 'Branding', 'Social Media', 'Posters', 'UI Design', 'Visual Identity']

  // Sample portfolio items - Replace with actual project data
  const portfolioItems = [
    { id: 1, title: 'Modern Brand Identity', category: 'Branding', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=800&fit=crop' },
    { id: 2, title: 'Social Media Campaign', category: 'Social Media', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=600&fit=crop' },
    { id: 3, title: 'Event Poster Design', category: 'Posters', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=800&fit=crop' },
    { id: 4, title: 'Mobile App UI', category: 'UI Design', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=800&fit=crop' },
    { id: 5, title: 'Corporate Visual Identity', category: 'Visual Identity', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=600&fit=crop' },
    { id: 6, title: 'Instagram Content Pack', category: 'Social Media', image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=800&fit=crop' },
    { id: 7, title: 'Tech Startup Branding', category: 'Branding', image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&h=600&fit=crop' },
    { id: 8, title: 'Music Festival Poster', category: 'Posters', image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=600&h=800&fit=crop' },
    { id: 9, title: 'Dashboard UI Design', category: 'UI Design', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=600&fit=crop' },
    { id: 10, title: 'Restaurant Branding', category: 'Branding', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=800&fit=crop' },
    { id: 11, title: 'LinkedIn Post Templates', category: 'Social Media', image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600&h=600&fit=crop' },
    { id: 12, title: 'Brand Guidelines', category: 'Visual Identity', image: 'https://images.unsplash.com/photo-1542744095-291d1f67b221?w=600&h=800&fit=crop' },
  ]

  const filteredItems = selectedCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-poppins font-bold mb-6">
            My <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Gallery</span>
          </h1>
          <p className="text-xl text-text-dark/70 dark:text-text-light/70 max-w-3xl mx-auto">
            Explore my collection of creative projects across various design disciplines
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white dark:bg-secondary text-text-dark dark:text-text-light hover:bg-primary/10 dark:hover:bg-primary/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-sm text-primary font-medium mb-2">{item.category}</p>
                    <h3 className="text-xl font-poppins font-bold text-white mb-4">{item.title}</h3>
                    <div className="flex space-x-3">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="p-2 bg-white/20 backdrop-blur-sm rounded-full"
                      >
                        <Eye className="w-5 h-5 text-white" />
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="p-2 bg-white/20 backdrop-blur-sm rounded-full"
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-2xl text-text-dark/50 dark:text-text-light/50">
              No projects found in this category
            </p>
          </motion.div>
        )}
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary transition-colors text-lg"
              >
                Close ✕
              </button>
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-auto rounded-2xl"
              />
              <div className="mt-6 text-center">
                <p className="text-primary font-medium mb-2">{selectedImage.category}</p>
                <h3 className="text-2xl font-poppins font-bold text-white">{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
