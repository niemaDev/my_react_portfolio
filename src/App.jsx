import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './App.css';
import profileImg from './assets/profile.jpg';
import { FaBriefcase } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import { FaPaintBrush } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FaDatabase } from "react-icons/fa";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
// Custom Cursor Component
const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [trails, setTrails] = useState([])
  const cursorRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      
      // Add trail
      setTrails(prev => {
        const newTrails = [{ x: e.clientX, y: e.clientY, id: Date.now() }, ...prev].slice(0, 8)
        return newTrails
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
 
  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed w-8 h-8 rounded-full border-2 border-purple-400 pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="fixed w-2 h-2 rounded-full bg-purple-500 pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{ type: 'spring', stiffness: 1000, damping: 50 }}
      />
      {trails.map((trail, i) => (
        <motion.div
          key={trail.id}
          className="fixed w-1 h-1 rounded-full bg-purple-400/50 pointer-events-none z-[9998]"
          initial={{ x: trail.x, y: trail.y, opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
        />
      ))}
    </>
  )
}

// Bento Card Component
const BentoCard = ({ children, className, delay = 0 }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay }}
      className={`relative group ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 h-full overflow-hidden group-hover:border-purple-500/50 transition-colors duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {children}
      </div>
    </motion.div>
  )
}

// Neon Text Component
const NeonText = ({ children, className }) => (
  <span className={`${className} relative`}>
    <span className="absolute inset-0 text-purple-500 blur-xl opacity-75 animate-pulse" />
    <span className="relative">{children}</span>
  </span>
)

function App() {
   const socials = [
  { name: 'GitHub', icon: <FaGithub />, link: 'https://github.com/niemaDev' },
  { name: 'LinkedIn', icon: <FaLinkedin />, link: 'https://www.linkedin.com/in/nimet-eyayu-29272a357' },
  { name: 'Twitter', icon: <FaTwitter />, link: 'https://x.com/QueenCoderN' },
  { name: 'Instagram', icon: <FaInstagram />, link: 'https://www.instagram.com/coder_rahaf?igsh=ZTcyem1nbjdqdXlu' },
];
  const [activeSection, setActiveSection] = useState('hero')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  useEffect(() => {
  const sections = ['hero', 'about', 'bento', 'projects', 'reviews', 'contact'];

  let ticking = false;

  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollPosition = window.scrollY + 120; // offset for navbar
        let currentSection = '';

        for (const section of sections) {
          const element = document.getElementById(section);

          if (element) {
            const offsetTop = element.offsetTop;
            const offsetHeight = element.offsetHeight;

            if (
              scrollPosition >= offsetTop &&
              scrollPosition < offsetTop + offsetHeight
            ) {
              currentSection = section;
              break;
            }
          }
        }

        if (currentSection) {
          setActiveSection(currentSection);
        }

        ticking = false;
      });

      ticking = true;
    }
  };

  window.addEventListener('scroll', handleScroll);

  handleScroll();

  return () => window.removeEventListener('scroll', handleScroll);
}, [])

  const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);

  if (element) {
    const offset = 80; // navbar height
    const top = element.offsetTop - offset;

    window.scrollTo({
      top,
      behavior: 'smooth',
    });

    setIsMenuOpen(false);
  }
};

  const handleFormSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'bento', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' }, 
  ]

  const techStack = {
    frontend: ['React', 'Vue.js', 'Next.js', 'TailwindCSS', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
    backend: ['Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'GraphQL'],
    database: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase'],
  }

 const projects = [
  {
    name: 'TanaGebeya',
    description: 'A full-stack e-commerce platform with product management, shopping cart, payment integration, and admin dashboard.',
    link: 'https://tana-gebeya.infinityfreeapp.com/', // Changed from liveLink to link
    github: 'https://github.com/niemaDev/tana-gebeya', // Changed from githubLink to github
    image: '/images/tanagebeya.png',
    tags: ['React.js', 'php', 'Mysql'],
    status: 'Live',
  },
  {
    name: 'HabeshaTour',
    description: 'Tour management system for booking tours, managing itineraries, and handling customer reservations.',
    link: 'https://habesha-tours.infinityfreeapp.com/', // Changed from liveLink to link
    github: 'https://github.com/niemaDev/habesha-tour', // Changed from githubLink to github
    image: '/images/habesha_tour.png',
    tags: ['React.js', 'php', 'Mysql'],
    status: 'Live',
  },
  {
    name: 'Al-Munazzam: Islamic To-Do App',
    description: 'A purpose-driven task management application designed to help you plan your day with intention and discipline. This app blends traditional productivity with an Islamic ethos, featuring a clean interface for managing tasks while integrating spiritual reminders.',
    link: 'https://islamic-to-do-five.vercel.app/', // Changed from liveLink to link
    github: 'https://github.com/niemaDev/Islamic-ToDo', // Changed from githubLink to github
    image: '/images/almunazam.png',
    tags: ['React.js', 'Tailwindcss'],
    status: 'Live',
  },
  {
    name: 'Form Validation',
    description: 'A responsive registration form with real-time client-side validation. Validates name, password, and email fields with instant error feedback. Built with pure HTML, CSS, and JavaScript.',
    link: 'https://form-validation-three-phi.vercel.app/', // Changed from liveLink to link
    github: 'https://github.com/niemaDev/Form_Validation', // Changed from githubLink to github
    image: '/images/form.png',
    tags: ['html', 'css', 'Js'],
    status: 'Live',
  },
  {
    name: 'Teqwa Clinic',
    description: 'Clinic management system with patient records, appointment scheduling, and inventory management.',
    link: '#', // Changed from liveLink to link - use '#' for coming soon
    github: 'https://github.com/niemaDev/teqwa-clinic', // Changed from githubLink to github
    image: '/images/teqwa_clinic.png',
    tags: ['Next.js', 'Express', 'MySQL', 'Redis'],
    status: 'Coming Soon',
  },
];
  const reviews = [
    {
      name: 'Abebe Bekele',
      role: 'CEO, TechStart Ethiopia',
      text: 'Nimet delivered an exceptional e-commerce platform for our business. Her attention to detail and technical expertise exceeded our expectations.',
      avatar: 'https://via.placeholder.com/60/7e22ce/ffffff?text=AB',
    },
    {
      name: 'Sara Tekle',
      role: 'Product Manager, TourEthiopia',
      text: 'Working with Nimet was a pleasure. She built our tour management system on time and with all the features we requested.',
      avatar: 'https://via.placeholder.com/60/9333ea/ffffff?text=ST',
    },
    {
      name: 'Dawit Mekonnen',
      role: 'Director, HealthCare Plus',
      text: 'The clinic management system Nimet developed has transformed our operations. Highly recommended developer!',
      avatar: 'https://via.placeholder.com/60/a855f7/ffffff?text=DM',
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <CustomCursor />
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 z-[100]"
        style={{ scaleX }}
      />

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

     {/* Navigation */}
{/* Navigation */}
<nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-shrink-0"
      >
        <NeonText className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          NE
        </NeonText>
      </motion.div>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex space-x-1">
        {navItems.map((item, index) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => scrollToSection(item.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative overflow-hidden ${
              activeSection === item.id
                ? 'text-purple-400'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            {activeSection === item.id && (
              <motion.div
                layoutId="activeNav"
                className="absolute inset-0 bg-purple-600/20 rounded-lg"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Hamburger Menu Button */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden p-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
      >
        <svg 
          className="w-6 h-6 transition-transform duration-300" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          {isMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  <AnimatePresence>
    {isMenuOpen && (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden relative z-50 bg-black/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
      >
        <div className="px-4 py-3 space-y-1">
          
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              
              // ✅ FIXED CLICK HANDLER
              onClick={() => {
                scrollToSection(item.id);
                setIsMenuOpen(false); // 🔥 CLOSE MENU
              }}

              className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 border border-purple-500/30'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                {activeSection === item.id && (
                  <span className="w-1 h-6 bg-purple-400 rounded-full" />
                )}
                {item.label}
              </span>
            </motion.button>
          ))}

          {/* Footer */}
          <div className="pt-4 mt-4 border-t border-white/10">
            <div className="flex justify-center gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-lg flex items-center justify-center text-lg text-gray-400 hover:text-white hover:border-purple-500/60 transition-all duration-300"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    )}
  </AnimatePresence>
</nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 relative">
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1.5, delay: 0.2 }}
            className="mb-8"
          >
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-purple-500 p-1 animate-spin-slow">
              <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-purple-500 p-1 animate-spin-slow">
  <div className="w-full h-full rounded-full overflow-hidden">
    <img
      src={profileImg}
      alt="Nimet"
      className="w-full h-full object-cover"
    />
  </div>
</div>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            <NeonText className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Nimet Eyayu
            </NeonText>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-2xl md:text-3xl text-gray-300 mb-4"
          >
            Full Stack Web Developer
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-lg text-gray-400 mb-8"
          >
             Bahir Dar, Ethiopia •  22 years old
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            {['2+ Years Experience', 'React Certified', 'Fundamental Programming Certified'].map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                className="px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/50 rounded-full text-purple-200 text-sm backdrop-blur-sm"
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-purple-600/30"
            >
              Get In Touch
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-transparent border-2 border-purple-500 text-purple-400 hover:bg-purple-600/10 font-semibold rounded-lg transition-all duration-300"
            >
              View Projects
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-4"
          >
            <NeonText className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </NeonText>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
          >
            Passionate about creating beautiful and functional web experiences
          </motion.p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <BentoCard delay={0.3}>
             <div className="text-5xl mb-4 text-purple-400">
  <FaBriefcase />
</div>
              <h3 className="text-2xl font-semibold text-purple-300 mb-3">Experience</h3>
              <p className="text-gray-300 leading-relaxed">
                With 2+ years of experience in web development, I specialize in building full-stack applications using modern technologies. I've worked on various projects ranging from e-commerce platforms to management systems.
              </p>
            </BentoCard>
            
            <BentoCard delay={0.5}>
             
<div className="text-5xl mb-4 text-purple-400">
  <FaGraduationCap />
</div>
              <h3 className="text-2xl font-semibold text-purple-300 mb-3">Certifications</h3>
              <ul className="text-gray-300 space-y-2">
                {['Fundamental Programming Certificate', 'React Stack Session Certificate', 'Full Stack Web Development'].map((cert, i) => (
                  <motion.li
                    key={cert}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-purple-400">✓</span>
                    {cert}
                  </motion.li>
                ))}
              </ul>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section id="bento" className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-4"
          >
            <NeonText className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Skills & Expertise
            </NeonText>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
          >
            Technologies I specialize in
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
            {/* Large card - Frontend */}
            <BentoCard className="md:col-span-2 md:row-span-2" delay={0.3}>
              <div className="text-4xl mb-4 text-purple-400">
  <FaPaintBrush />
</div>
              <h3 className="text-2xl font-semibold text-purple-300 mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.frontend.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full text-purple-200 text-sm hover:border-purple-500/60 transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </BentoCard>
            
            {/* Medium card - Backend */}
            <BentoCard className="md:col-span-1 md:row-span-1" delay={0.4}>
              <div className="text-3xl mb-3 text-purple-400">
  <FaCog />
</div>
              <h3 className="text-xl font-semibold text-purple-300 mb-3">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.backend.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full text-purple-200 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </BentoCard>
            
            {/* Medium card - Database */}
            <BentoCard className="md:col-span-1 md:row-span-1" delay={0.5}>
              <div className="text-3xl mb-3 text-purple-400">
  <FaDatabase />
</div>
              <h3 className="text-xl font-semibold text-purple-300 mb-3">Database</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.database.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full text-purple-200 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </BentoCard>
            
            {/* Stats card */}
            <BentoCard className="md:col-span-2 md:row-span-1" delay={0.6}>
              <div className="flex items-center justify-around h-full">
                {[
                  { label: 'Projects', value: '20+' },
                  { label: 'Clients', value: '15+' },
                  { label: 'Years', value: '2+' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </BentoCard>
          </div>
        </div>
      </section>

{/* Projects Section - FULLY UPDATED WITH WORKING LINKS */}
<section id="projects" className="py-32 px-4 relative">
  <div className="max-w-6xl mx-auto">
    <motion.h2
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-5xl md:text-6xl font-bold text-center mb-4"
    >
      <NeonText className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
        Featured Projects
      </NeonText>
    </motion.h2>
    
    <motion.p
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
    >
      Some of my recent work
    </motion.p>
    
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <BentoCard key={project.name} className="overflow-hidden flex flex-col" delay={0.3 + index * 0.1}>
          <div className="relative h-48 overflow-hidden rounded-2xl mb-4">
            <motion.img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/400x250/7c3aed/ffffff?text=${project.name}`;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            
            {project.status && (
              <div className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full ${
                project.status === 'Live' 
                  ? 'bg-green-500/90 text-white' 
                  : 'bg-yellow-500/90 text-black'
              }`}>
                {project.status}
              </div>
            )}
          </div>
          
          <h3 className="text-xl font-semibold text-purple-300 mb-2">{project.name}</h3>
          <p className="text-gray-300 text-sm mb-4 line-clamp-3 flex-grow">{project.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded text-purple-200 text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-3 mt-auto">
            {/* Live Demo - ONLY shows if project.link exists and is not '#' */}
            {project.link && project.link !== '#' && (
             <motion.a
  href={project.link}
  target="_blank"
  rel="noopener noreferrer"
  onClick={(e) => {
    if (!project.link || project.link === '#') {
      e.preventDefault();
      alert("Link not available");
    }
  }}
  className="relative z-50 inline-flex items-center gap-2 px-4 py-2 ..."
>
  Live Demo
</motion.a>
            )}
            
         {/* Source Code - ONLY shows if project.github exists */}
{project.github && (
  <motion.a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => {
      e.stopPropagation(); // prevents parent click blocking
    }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="relative z-20 inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-all duration-300 border border-gray-700 hover:border-gray-600"
  >
    <svg
      className="w-4 h-4"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.300-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>

    <span>Source Code</span>
  </motion.a>
)}
          </div>
        </BentoCard>
      ))}
    </div>
  </div>
</section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-4"
          >
            <NeonText className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Client Reviews
            </NeonText>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
          >
            What people say about working with me
          </motion.p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <BentoCard key={review.name} delay={0.3 + index * 0.1}>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-14 h-14 rounded-full border-2 border-purple-500"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-purple-300">{review.name}</h3>
                    <p className="text-purple-400 text-sm">{review.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                
                <p className="text-gray-300 text-sm leading-relaxed">"{review.text}"</p>
              </BentoCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-center mb-4"
          >
            <NeonText className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Get In Touch
            </NeonText>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
          >
            Have a project in mind? Let's work together!
          </motion.p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <BentoCard delay={0.3}>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-purple-300 mb-2 text-sm font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-purple-300 mb-2 text-sm font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-purple-300 mb-2 text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-purple-600/30"
                >
                  Send Message
                </motion.button>
              </form>
            </BentoCard>
            
            <div className="space-y-6">
              <BentoCard delay={0.4}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-purple-300">Phone</h3>
                    <p className="text-gray-300">+251 954100979</p>
                  </div>
                </div>
              </BentoCard>
              
              <BentoCard delay={0.5}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-purple-300">Location</h3>
                    <p className="text-gray-300">Bahir Dar, Ethiopia</p>
                  </div>
                </div>
              </BentoCard>
              
            <BentoCard delay={0.6}>
  <h3 className="text-lg font-semibold text-purple-300 mb-4">Follow Me</h3>
  
  <div className="flex gap-4">
    {socials.map((social, i) => (
      <motion.a
        key={social.name}
        href={social.link}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7 + i * 0.1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="w-12 h-12 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-lg flex items-center justify-center text-2xl hover:border-purple-500/60 transition-all duration-300"
      >
        {social.icon}
      </motion.a>
    ))}
  </div>
</BentoCard>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Nimet Eyayu. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Built with React, Vite, TailwindCSS & Framer Motion
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App