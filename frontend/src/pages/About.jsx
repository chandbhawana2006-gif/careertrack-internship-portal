
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
    return (
        <>
            <Navbar />

            <section className="min-h-screen px-8 py-20 text-center bg-gray-50">
                <h1 className="text-4xl font-bold text-blue-700">
                    About CareerTrack
                </h1>

                <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
                    CareerTrack is an AI-powered internship and job portal
                    designed to help students discover career opportunities
                    based on their skills, interests and career goals.
                </p>
            </section>

            <Footer />
        </>
    )
}

export default About
