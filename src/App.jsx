import { motion } from 'framer-motion'
import Header from './components/Header'
import Timeline from './components/Timeline'
import Hobbies from './components/Hobbies'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <Timeline />
        <Hobbies />
      </main>
      <Footer />
    </div>
  )
}