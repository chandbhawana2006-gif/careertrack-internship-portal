
function Hero() {
    return (
        <section
            id="home"
            className="px-8 py-20 text-center bg-blue-50"
        >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Find Your Dream Internship
            </h2>

            <p className="mt-5 text-gray-600 text-lg">
                Discover internships and job opportunities that match your skills.
            </p>

            <div className="mt-8 flex justify-center gap-3 flex-wrap">
                <input
                    type="text"
                    placeholder="Search internships or jobs..."
                    className="border bg-white rounded-lg px-5 py-3 w-72"
                />

                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                    Search
                </button>
            </div>
        </section>
    )
}

export default Hero

