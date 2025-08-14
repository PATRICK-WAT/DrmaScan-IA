import { useState, useRef, useEffect } from "react";
import { UserCircle2Icon, ChevronDown, LogOut, Settings } from "lucide-react";

export default function Herder() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Exemple d'utilisateur (à remplacer par tes données dynamiques si besoin)
  const user = {
    nom: "Patrick",
    role: "Patient",
    avatar: "", // Mets le chemin de l'image si tu veux une vraie photo
  };

  // Fermer le menu si on clique en dehors
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white h-15 w-full shadow flex items-center justify-between py-3 md:px-8 px-3 fixed top-0 left-0 z-50">
      <input
        type="text"
        placeholder="Rechercher..."
        className="md:h-9 border border-blue-700 bg-gray-100 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300 px-4 w-2/3 md:w-1/3"
      />
      <div className="flex items-center gap-3 mr-2 relative" ref={menuRef}>
        {user.avatar ? (
          <img
            src={user.avatar}
            alt="avatar"
            className="w-10 h-10 rounded-full border object-cover"
          />
        ) : (
          <UserCircle2Icon className="text-gray-800 h-10 w-10" />
        )}
        <div className="flex flex-col items-start">
          <span className="font-semibold text-gray-800">{user.nom}</span>
          <span className="text-xs text-gray-500">{user.role}</span>
        </div>
        <button
          className="focus:outline-none"
          onClick={() => setOpen((o) => !o)}
        >
          <ChevronDown className="text-gray-500 w-5 h-5" />
        </button>
        {/* Menu déroulant */}
        {open && (
          <div className="absolute right-0 top-14 bg-white border rounded-lg shadow-lg min-w-[160px] py-2 z-50">
            <button className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 gap-2">
              <Settings size={18} /> Paramètres
            </button>
            <button className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 gap-2">
              <LogOut size={18} /> Déconnexion
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}