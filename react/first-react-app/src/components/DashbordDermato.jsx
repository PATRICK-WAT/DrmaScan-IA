import { Users, Activity, History } from "lucide-react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function DashbordDermato() {
  // Statistiques fictives, à remplacer par tes vraies données
  const stats = [
    {
      icon: <Users size={32} />,
      label: "Patients suivis",
      value: 24,
      color: "bg-blue-100 text-blue-800",
      link: "/Patients"
    },
    {
      icon: <Activity size={32} />,
      label: "Consultations",
      value: 42,
      color: "bg-green-100 text-green-800",
      link: "/Consultations"
    },
    {
      icon: <History size={32} />,
      label: "Analyses validées",
      value: 17,
      color: "bg-yellow-100 text-yellow-800",
      link: "/Analyses"
    }
  ];

  // Exemple de données pour le BarChart
  const data = [
    { semaine: "S1", consultations: 5, analyses: 2 },
    { semaine: "S2", consultations: 8, analyses: 3 },
    { semaine: "S3", consultations: 7, analyses: 4 },
    { semaine: "S4", consultations: 10, analyses: 5 },
    { semaine: "S5", consultations: 12, analyses: 3 },
  ];

  return (
    <div className="pt-20 px-6">
      <h1 className="text-2xl font-bold mb-6">Tableau de bord Dermatologue</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <Link to={stat.link} key={idx} className={`rounded-xl p-6 flex flex-col items-center shadow hover:scale-105 transition cursor-pointer ${stat.color}`}>
            <div>{stat.icon}</div>
            <div className="text-lg font-semibold mt-2">{stat.label}</div>
            <div className="text-3xl font-bold mt-1">{stat.value}</div>
          </Link>
        ))}
      </div>
    
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-xl font-bold mb-4 text-center">Consultations & Analyses par semaine</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="semaine" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="consultations" fill="#2563eb" name="Consultations" />
            <Bar dataKey="analyses" fill="#fbbf24" name="Analyses validées" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4 text-center">Dernières consultations</h2>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Patient A - 12/08/2025 : Suivi post-traitement</li>
          <li>Patient B - 10/08/2025 : Nouvelle consultation</li>
          <li>Patient C - 08/08/2025 : Résultat d'analyse validé</li>
        </ul>
      </div>
    </div>
  );
}