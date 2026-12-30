
function Card({ company, role, location, duration }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-md border">
            <h3 className="text-xl font-bold text-blue-700">
                {company}
            </h3>

            <p className="font-semibold mt-4">{role}</p>
            <p className="text-gray-500 mt-2">{location}</p>
            <p className="text-gray-500">{duration}</p>

            <button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg">
                View Details
            </button>
        </div>
    )
}

export default Card
