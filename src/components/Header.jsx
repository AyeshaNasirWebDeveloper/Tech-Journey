import { motion } from 'framer-motion'
import AnimatedText from './AnimatedText'
import profilePic from '../assets/pp.png'

export default function Header() {
  return (
    <header className="relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-12 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 sm:mb-8 md:mb-10"
        >
          <div className="
            w-48 h-58 
            sm:w-32 sm:h-45
            md:w-40 md:h-55 
            lg:w-62 lg:h-75
            rounded-full border-4 border-purple-400 
            overflow-hidden shadow-lg shadow-purple-500/30
          ">
            <img 
              src= {profilePic}
              alt="Pic" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>

        <AnimatedText 
          text="My Tech Journey" 
          className="
            text-3xl
            sm:text-4xl
            md:text-5xl
            lg:text-6xl
            font-bold mb-3 sm:mb-4 md:mb-5 
            bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-300
          "
        />
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="
            text-base
            sm:text-lg
            md:text-xl
            text-purple-200 
            max-w-xs
            sm:max-w-sm
            md:max-w-md
            lg:max-w-2xl
            px-2
            sm:px-0
          "
        >
          From childhood curiosity to professional passion - the story of how technology became my life's work
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 sm:mt-10 md:mt-12 lg:mt-16"
        >
          <div className="animate-bounce-slow">
            <svg 
              className="
                w-6 h-6
                sm:w-7 sm:h-7
                md:w-8 md:h-8
                text-purple-300
              " 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.3, 0], scale: [0, 1, 0] }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute rounded-full bg-purple-500"
            style={{
              width: `${3 + Math.random() * 8}px`,
              height: `${3 + Math.random() * 8}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </header>
  )
}