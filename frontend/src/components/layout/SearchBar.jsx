export default function SearchBar() {
  return (
    <div className="flex-1">
      <input
        type="text"
        placeholder="Buscar libros..."
        className="w-full p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
