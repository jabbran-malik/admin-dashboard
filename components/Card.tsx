type CardProps = {
  title: string
  value: string | number
}

export default function Card({ title, value }: CardProps) {
  return (
    <div className="bg-white border-l-4 border-blue-500 p-6 rounded-xl shadow-md">
      <h2 className="text-gray-500 text-sm">{title}</h2>
      <p className="text-2xl font-bold text-gray-800 mt-2">
        {value}
      </p>
    </div>
  )
}