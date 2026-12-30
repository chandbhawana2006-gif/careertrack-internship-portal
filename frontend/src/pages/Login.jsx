
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Login() {
    return (
        <>
            <Navbar />

            <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">

                <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

                    <h1 className="text-3xl font-bold text-center text-blue-700">
                        Welcome Back
                    </h1>

                    <p className="text-center text-gray-500 mt-3">
                        Login to your CareerTrack account
                    </p>

                    <form className="mt-8">

                        <label className="block mb-2 font-medium">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full border rounded-lg p-3 mb-5"
                        />

                        <label className="block mb-2 font-medium">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            className="w-full border rounded-lg p-3 mb-5"
                        />

                        <button
                            type="button"
                            className="w-full bg-blue-600 text-white py-3 rounded-lg"
                        >
                            Login
                        </button>

                    </form>

                    <p className="text-center mt-6 text-gray-500">
                        Don't have an account? Sign Up
                    </p>

                </div>
            </section>

            <Footer />
        </>
    )
}

export default Login
