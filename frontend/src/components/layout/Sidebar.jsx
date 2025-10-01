export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-800 text-white p-4">
      <h2 className="text-xl font-bold mb-6">Menú</h2>
      <ul className="space-y-4">
        <li className="hover:text-gray-300 cursor-pointer">Inicio</li>
        <li className="hover:text-gray-300 cursor-pointer">Libros</li>
        <li className="hover:text-gray-300 cursor-pointer">Autores</li>
        <li className="hover:text-gray-300 cursor-pointer">Géneros</li>
      </ul>
    </aside>
  );
}
