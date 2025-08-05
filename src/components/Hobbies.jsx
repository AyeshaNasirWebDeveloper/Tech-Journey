import { motion } from 'framer-motion'
import AnimatedText from './AnimatedText'

const hobbies = [
  {
    title: "Self Learning",
    description: "Mastering IT through curated social media content & online courses",
    icon: "📚",
    color: "from-indigo-600 via-purple-600 to-blue-500",
    bg: "bg-gradient-to-br",
    ring: "ring-blue-400"
  },
  {
    title: "Picnic Adventures",
    description: "Exploring nature's beauty through outdoor dining experiences",
    icon: "🧺",
    color: "from-emerald-800 via-teal-700 to-green-800",
    bg: "bg-gradient-to-tr",
    ring: "ring-emerald-500"
  },
  {
    title: "Open Source",
    description: "Contributing to community-driven tech projects worldwide",
    icon: "👨‍💻",
    color: "from-amber-600 via-orange-500 to-red-500",
    bg: "bg-gradient-to-bl",
    ring: "ring-amber-400"
  },
  {
    title: "Family Time",
    description: "Creating memories with loved ones through shared activities",
    icon: "👨‍👩‍👧‍👦",
    color: "from-rose-500 via-pink-500 to-fuchsia-500",
    bg: "bg-gradient-to-tl",
    ring: "ring-rose-700"
  }
]

export default function Hobbies() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Floating gradient circles */}
      <div className="absolute -top-32 -left-32 w-64 h-64 bg-purple-600 rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-amber-600 rounded-full filter blur-3xl opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <AnimatedText 
          text="Life Beyond Code" 
          className="text-4xl md:text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-300"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className={`absolute -inset-0.5 rounded-xl ${hobby.bg} ${hobby.color} opacity-75 group-hover:opacity-100 blur-sm transition duration-500`}></div>
              
              <div className={`relative h-full ${hobby.bg} ${hobby.color} rounded-xl p-8 shadow-2xl`}>
                <div className={`mb-6 w-20 h-20 rounded-full ${hobby.bg} ${hobby.color} flex items-center justify-center text-4xl shadow-lg ring-4 ${hobby.ring} ring-opacity-50`}>
                  {hobby.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">{hobby.title}</h3>
                <p className="text-gray-100 text-opacity-90">{hobby.description}</p>
                
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition duration-500 bg-black"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}