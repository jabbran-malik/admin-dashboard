export default function Home() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-gray-500">Users</h2>
        <p className="text-2xl font-bold text-gray-400">120</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-gray-500">Products</h2>
        <p className="text-2xl font-bold text-gray-400">80</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-gray-500">Orders</h2>
        <p className="text-2xl font-bold text-gray-400">45</p>
      </div>
    </div>
  )
}