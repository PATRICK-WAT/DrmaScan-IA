 import { Scan } from "lucide-react";
import React from "react";
import { Eye } from "lucide-react";
 
 const historiques =[
    {id:1,
        Image: "src/assets/istockphoto-1127255820-612x612.jpg",
     date:"05 Aout 2025",
     heure:"14:35",
    resultat:"Probable eczéma"
    },
    {
        id:2,
        Image: "src/assets/istockphoto-972176820-612x612.jpg",
     date:"30 juillet 2025",
     heure:"09:22",
    resultat:"Suspecion d'acné"
    },
   {
    id:3,
    Image:"src/assets/istockphoto-1186513808-612x612.jpg",
     date:"22 Aout 2025",
     heure:"17:50",
    resultat:"Psoriasis léger"
   },
];
export default function Historique (){
    return(
        <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
            <h2 className="text-2xl font-bold mb-6 text-center text-dermascan-primary">
                Historique des Analyses
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             {historiques.map((Scan)=> (
                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale--[1.01] transition-transform">
             <img 
             src={Scan.Image}
             className="w-full h-48 object-cover"
             />
             <div className="p-4 space-y-2">
              <p className="text-gray-700">
                <strong>Date : </strong>{Scan.date} à {Scan.heure}</p>
                <strong> Diagnostic : </strong>{Scan.resultat}
                <button className="w-full mt-2 flex itemes-center justify-center gap-2 border border-blue-600 rounded-md hover:bg-blue-50 transition"><Eye className="w-4 d-4 text-amber-800"/>
                    
               voir détails
                </button>
             </div>

                </div>
    
           ))}
            </div>
        </div>
    )
}