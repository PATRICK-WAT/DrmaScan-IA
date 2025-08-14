import Herder from "../pages/Herder";
import { Users, Activity, History } from "lucide-react";
import { Link } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function DashbordPatient() {
  const stats = [
    {
      icon: <Activity size={32} />,
      label: "Analyses réalisées",
      value: 8,
      color: "bg-blue-100 text-blue-800",
      link: "/Analyse"
    },
    {
      icon: <History size={32} />,
      label: "Historique",
      value: 12,
      color: "bg-green-100 text-green-800",
      link: "/Historique"
    },
    {
      icon: <Users size={32} />,
      label: "Dermatologues consultés",
      value: 3,
      color: "bg-yellow-100 text-yellow-800",
      link: "/Dermatologue"
    }
  ];

  const data = [
    { date: "01/07", analyses: 1 },
    { date: "08/07", analyses: 2 },
    { date: "15/07", analyses: 2 },
    { date: "22/07", analyses: 1 },
    { date: "29/07", analyses: 3 },
    { date: "05/08", analyses: 2 },
    { date: "12/08", analyses: 1 },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-4xl">
        <h1 className="text-2xl font-bold mb-6 text-center">Bienvenue sur votre tableau de bord patient</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <Link to={stat.link} key={idx} className={`rounded-xl p-6 flex flex-col items-center shadow hover:scale-105 transition cursor-pointer ${stat.color}`}>
              <div>{stat.icon}</div>
              <div className="text-lg font-semibold mt-2">{stat.label}</div>
              <div className="text-3xl font-bold mt-1">{stat.value}</div>
            </Link>
          ))}
        </div>
        {/* Courbe d'évolution des analyses */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-center">Évolution de vos analyses</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="analyses" stroke="#2563eb" strokeWidth={3} dot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-center">Dernières analyses</h2>
          <ul className="list-disc pl-6 text-gray-700">
            <li>Analyse du 12/08/2025 : Résultat normal</li>
            <li>Analyse du 05/08/2025 : Suivi recommandé</li>
            <li>Analyse du 28/07/2025 : Résultat normal</li>
          </ul>
        </div>
      </div>
    </div>
  );
}