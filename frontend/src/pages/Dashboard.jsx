
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Dashboard() {
    return (
        <>
            <Navbar />

            <section className="min-h-screen bg-gray-50 px-8 py-16">
                <div className="max-w-5xl mx-auto">

                    <h1 className="text-4xl font-bold text-blue-700">
                        Student Dashboard
                    </h1>

                    <p className="mt-4 text-gray-600">
                        Welcome to your CareerTrack dashboard.
                        Manage your applications and explore career opportunities.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                        <div className="bg-white p-6 rounded-xl shadow">
                            <h2 className="font-bold text-xl">12</h2>
                            <p className="text-gray-500 mt-2">Total Applications</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow">
                            <h2 className="font-bold text-xl">8</h2>
                            <p className="text-gray-500 mt-2">Saved Internships</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow">
                            <h2 className="font-bold text-xl">3</h2>
                            <p className="text-gray-500 mt-2">Interviews</p>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default Dashboard
