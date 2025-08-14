import Button from "./button";
import { Users, Activity, MessageCircle, Table2Icon, History } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen fixed overflow-auto bg-blue-800 flex flex-col py-4 px-2">
      <div className="flex justify-center mb-8">
        <img
          src="src/assets/dermascan 2.png"
          className="w-40 h-40 object-contain relative top-10"
          alt="logo"
        />
      </div>
      <nav className="flex flex-col gap-4">
        <Button Url={Table2Icon} text="Tableau de bord" lien="/Principale" />
        <Button Url={Users} text="Profil" lien="/Profile" />
        <Button Url={Activity} text="Analyse" lien="/Analyse" />
        <Button Url={History} text="Historique" lien="/Historique" />
        <Button Url={Users} text="Dermatologues" lien="/Dermatologue" />
        {/* Ajoute d'autres boutons ici si besoin */}
      </nav>
    </aside>
  );
}