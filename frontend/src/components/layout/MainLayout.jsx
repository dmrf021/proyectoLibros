import Sidebar from "./Sidebar";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";

export default function MainLayout({ children }) {
  return (
    <div className="flex h-screen">
      {/* Barra lateral izquierda */}
      <Sidebar />

      {/* Contenido principal */}
      <div className="flex-1 flex flex-col">
        {/* Cabecera con búsqueda y menú de usuario */}
        <header className="flex items-center justify-between p-4 border-b bg-gray-100">
          <SearchBar />
          <UserMenu />
        </header>

        {/* Área central para las vistas */}
        <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
