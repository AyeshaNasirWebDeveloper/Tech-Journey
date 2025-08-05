import { motion } from 'framer-motion'
import AnimatedText from './AnimatedText'

const timelineData = [
    {
    year: "2015-2018",
    title: "Early Fascination",
    description: "As a childhood, I saw my father using computers, sparking my interest in technology and coding from a young age.",
    icon: "👶"
  },
  {
    year: "2019",
    title: "Accounting Software Training",
    description: "Learned Tally, QuickBooks, and Peachtree at A4Accounting, gaining financial software expertise.",
    icon: "📊"
  },
  {
    year: "2020",
    title: "Graphic Design Education",
    description: "Mastered Adobe Illustrator at M/S Munzester, developing visual design skills.",
    icon: "🎨"
  },
  {
    year: "2020-2021",
    title: "Amazon VA Certification",
    description: "Completed Amazon Virtual Assistant course at M/S Enablers, mastering tools like Helium10 and Jungle Scout.",
    icon: "🛒"
  },
  {
    year: "2021",
    title: "Product Hunter Internships",
    description: "Completed multiple internships identifying profitable products for Amazon and Etsy sellers.",
    icon: "🔍"
  },
  {
    year: "2021-2022",
    title: "Professional Product Hunter",
    description: "Worked at M/S E-Com Squad for 6 months, specializing in product research and sourcing.",
    icon: "📦"
  },
  {
    year: "2022",
    title: "Digital Marketing Transition",
    description: "Learned Social Media Management, Influencer Marketing, and Customer Support strategies.",
    icon: "📱"
  },
  {
    year: "2022-2024",
    title: "Digital Marketing Specialist",
    description: "3.5 years at M/S Fulfill It managing social media, influencer campaigns, and customer support.",
    icon: "💡"
  },
  {
    year: "2024-2025",
    title: "Influencer Marketer",
    description: "1 year at Rising Digitally, executing influencer marketing strategies for brands.",
    icon: "✨"
  },
  {
    year: "2023-2024",
    title: "Web Development Foundations",
    description: "Learned HTML/CSS at M/S Tech Force Pakistan, beginning my coding journey.",
    icon: "👨‍💻"
  },
  {
    year: "2023-2025",
    title: "MERN Stack Development",
    description: "Enrolled in Saylani Mass IT Training Program for full-stack development.",
    icon: "🚀"
  },
  {
    year: "2024-2025",
    title: "AI Specialization",
    description: "Pursuing Agentic AI Course at GIAIC (Web 3, Metaverse & AI Initiative).",
    icon: "🧠"
  },
  {
    year: "2024",
    title: "Frontend Internships",
    description: "Gained practical experience at CodeTech IT Solutions and Code Alpha.",
    icon: "💻"
  }
]

export default function Timeline() {
  return (
    <section className="container mx-auto px-4 relative z-10 py-8">
        <AnimatedText 
          text="My Professional Journey" 
          className="text-4xl md:text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-300"
        />
      
      <div className="relative">
        <div className="absolute left-1/2 w-1 h-full -ml-0.5 bg-gradient-to-b from-purple-500 to-pink-500 shadow-lg"></div>
        
        <div className="space-y-8">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`relative flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-center`}
            >
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-purple-600 border-4 border-purple-300 flex items-center justify-center text-2xl shadow-lg z-10">
                {item.icon}
              </div>
              
              <div className={`flex-1 ${index % 2 === 0 ? 'ml-8' : 'mr-8'}`}>
                <div className={`p-6 rounded-lg shadow-lg ${index % 2 === 0 ? 'bg-gray-800' : 'bg-purple-900'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <span className="text-sm text-purple-200">{item.year}</span>
                  </div>
                  <p className="text-gray-300">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}