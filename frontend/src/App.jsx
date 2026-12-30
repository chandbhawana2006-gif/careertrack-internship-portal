
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Footer from './components/Footer'

import About from './pages/About'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'

function Home() {
  const internships = [
    {
      company: 'Google',
      role: 'Web Development Intern',
      location: 'Remote',
      duration: '3 Months',
    },
    {
      company: 'Microsoft',
      role: 'Data Science Intern',
      location: 'Bangalore',
      duration: '6 Months',
    },
    {
      company: 'Infosys',
      role: 'AI/ML Intern',
      location: 'Pune',
      duration: '3 Months',
    },
  ]

  return (
    <>
      <Navbar />
      <Hero />

      <section id="internships" className="px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Internships
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {internships.map((item) => (
            <Card key={item.company} {...item} />
          ))}
        </div>
      </section>

      <section className="bg-blue-50 px-8 py-16 text-center">
        <h2 className="text-3xl font-bold">
          AI-Powered Career Recommendations
        </h2>

        <p className="mt-4 text-gray-600">
          Get internship recommendations based on your skills and interests.
        </p>

        <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg">
          Explore Recommendations
        </button>
      </section>

      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default App
