import { useState } from "react";

export default function UserMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Usuario
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg">
          <ul className="text-gray-700">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Perfil
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Configuración
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Cerrar sesión
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
