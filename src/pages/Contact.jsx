import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Linkedin, Instagram, Globe, Palette, CheckCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const contactInfo = [
    { icon: Mail, title: 'Email', value: 'guptaaman6378@example.com', link: 'mailto:aman.gupta@example.com' },
    { icon: Phone, title: 'Phone', value: '+91 6378069936', link: 'tel:+6378069936' },
    { icon: MapPin, title: 'Location', value: 'India', link: null },
  ]

  const socialLinks = [
    { icon: Linkedin, name: 'LinkedIn', url: 'https://linkedin.com', color: 'hover:text-[#0077B5]' },
    { icon: Instagram, name: 'Instagram', url: 'https://instagram.com', color: 'hover:text-[#E4405F]' },
    { icon: Globe, name: 'Dribbble', url: 'https://dribbble.com', color: 'hover:text-[#EA4C89]' },
    { icon: Palette, name: 'Behance', url: 'https://behance.net', color: 'hover:text-[#1769FF]' },
  ]

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      console.log('Form submitted:', formData)
      setIsSubmitted(true)
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' })
        setIsSubmitted(false)
      }, 3000)
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h1 className="text-5xl font-poppins font-bold mb-6">
            Get in <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-xl text-text-dark/70 dark:text-text-light/70 max-w-3xl mx-auto">
            Have a project in mind? Let's work together to create something extraordinary
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="bg-white dark:bg-secondary rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-poppins font-bold mb-6">Send a Message</h2>
              {isSubmitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12">
                  <CheckCircle className="w-16 h-16 text-primary mb-4" />
                  <h3 className="text-2xl font-poppins font-bold mb-2">Thank You!</h3>
                  <p className="text-text-dark/70 dark:text-text-light/70 text-center">Your message has been sent successfully!</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name *</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-primary`}
                      placeholder="John Doe" />
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email *</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-primary`}
                      placeholder="john@example.com" />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject *</label>
                    <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.subject ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-primary`}
                      placeholder="Project Inquiry" />
                    {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject}</p>}
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">Message *</label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="5"
                      className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-light-bg dark:bg-dark-bg focus:outline-none focus:ring-2 focus:ring-primary resize-none`}
                      placeholder="Tell me about your project..." />
                    {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
                    className="w-full px-6 py-4 bg-primary text-white rounded-lg font-medium flex items-center justify-center space-x-2 hover:shadow-lg transition-shadow">
                    <span>Send Message</span>
                    <Send className="w-5 h-5" />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="space-y-8">
            <div>
              <h2 className="text-2xl font-poppins font-bold mb-6">Contact Information</h2>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <motion.div key={info.title} whileHover={{ x: 5 }} className="flex items-center space-x-4 p-4 bg-white dark:bg-secondary rounded-xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-text-dark/60 dark:text-text-light/60">{info.title}</p>
                      {info.link ? (
                        <a href={info.link} className="font-medium hover:text-primary transition-colors">{info.value}</a>
                      ) : (
                        <p className="font-medium">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-poppins font-bold mb-6">Follow Me</h2>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social) => (
                  <motion.a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-3 p-4 bg-white dark:bg-secondary rounded-xl hover:shadow-lg transition-all ${social.color}`}>
                    <social.icon className="w-6 h-6" />
                    <span className="font-medium">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8">
              <h3 className="text-xl font-poppins font-bold mb-4">Let's Collaborate!</h3>
              <p className="text-text-dark/70 dark:text-text-light/70 mb-4">
                I'm always excited to work on new projects and help brands tell their stories through design.
              </p>
              <p className="text-text-dark/70 dark:text-text-light/70">
                Whether you need branding, UI design, or visual identity, I'm here to help bring your vision to life.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact
