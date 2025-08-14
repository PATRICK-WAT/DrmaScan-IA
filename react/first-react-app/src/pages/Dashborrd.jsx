import Sidebar from "../components/Sidebar";
import Herder from "./Herder";
import Graphe from "../components/Graphe";
import { divis } from "../utils/outils";
import Graphec from "../components/Graphec";
import { Users, Activity, MessageCircle, TrendingUp, TrendingDown } from "lucide-react";

export default function Dashborrnd() {
  // Ajoute dynamiquement des icônes et tendances si besoin
  const divisWithIcons = divis.map((di) => ({
    ...di,
    icon:
      di.name.toLowerCase().includes("patient") ? <Users size={32} /> :
      di.name.toLowerCase().includes("consultation") ? <Activity size={32} /> :
      di.name.toLowerCase().includes("message") ? <MessageCircle size={32} /> :
      <Users size={32} />,
    trend: di.trend || 0,
    link: di.link || "#",
  }));

  return (
    <section className="h-screen w-screen flex flex-col-reverse md:flex-row bg-gray-100">
      <div className="md:w-1/4 w-full h-1/10 md:h-full">
        <Sidebar />
      </div>
      <div className="w-full h-9/10 md:h-full text-gray-800">
        <div>
          <Herder />
        </div>
        <div className="flex flex-col gap-4 md:flex-row justify-center w-full p-3">
          {divisWithIcons.map((di, idx) => (
            <div
              key={idx}
              className={`flex-1 min-w-[180px] max-w-xs rounded-xl shadow-md p-4 flex items-center gap-4 transition hover:scale-105 hover:shadow-lg cursor-pointer ${di.bg}`}
              onClick={() => di.link && window.location.assign(di.link)}
            >
              <div className="text-3xl">{di.icon}</div>
              <div>
                <p className="text-gray-600">{di.name}</p>
                <h1 className="text-gray-800 font-bold text-2xl">{di.value}</h1>
                {typeof di.trend === "number" && (
                  <span className={`text-sm flex items-center gap-1 ${di.trend > 0 ? "text-green-600" : di.trend < 0 ? "text-red-600" : "text-gray-400"}`}>
                    {di.trend > 0 && <TrendingUp size={16} />}
                    {di.trend < 0 && <TrendingDown size={16} />}
                    {di.trend !== 0 && `${Math.abs(di.trend)}%`}
                    {di.trend === 0 && "Stable"}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3">
          <Graphe />
          <Graphec />
        </div>
      </div>
    </section>
  );
}
