
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm flex-wrap gap-4">
            <Link to="/" className="text-2xl font-bold text-blue-700">
                CareerTrack
            </Link>

            <div className="flex gap-6 items-center flex-wrap">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/dashboard">Dashboard</Link>

                <Link
                    to="/login"
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Login
                </Link>
            </div>
        </nav>
    )
}

export default Navbar
