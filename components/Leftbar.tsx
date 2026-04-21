import Link from "next/link"

export default function LeftBar() {
  return (
    <div className="w-64 h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6">
      <h2 className="text-2xl font-bold mb-10">Admin Panel</h2>

      <ul className="space-y-4">
        <li>
          <Link href="/" className="block p-3 hover:bg-gray-700 rounded">
            Dashboard
          </Link>
        </li>

        <li>
          <Link href="/users" className="block p-3 hover:bg-gray-700 rounded">
            Users
          </Link>
        </li>

        <li>
          <Link href="/products" className="block p-3 hover:bg-gray-700 rounded">
            Products
          </Link>
        </li>

        <li>
          <Link href="/settings" className="block p-3 hover:bg-gray-700 rounded">
            Settings
          </Link>
        </li>
      </ul>
    </div>
  )
}