export default function Navbar() {
  return (
    <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center border-b">
      <h1 className="text-xl font-semibold text-gray-700">
        Dashboard
      </h1>

      <button className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 py-2 rounded-lg shadow">
        Logout
      </button>
    </div>
  )
}