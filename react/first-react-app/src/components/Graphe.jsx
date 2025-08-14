  import { CartesianGrid, Legend, LineChart,  ResponsiveContainer, Tooltip, XAxis, YAxis, Line,  } from "recharts";

 export default function Graphe (){
  
const data = [
    {name: "jan",
    analyses: 8, utilisateurs: 7,
    anormau: 2},
      {name: "fev",
    analyses: 4, utilisateurs: 5,
    anormau: 10},
      {name: "mar",
    analyses:5, utilisateurs: 35,
    anormau: 18},
      {name: "Avril",
    analyses: 15, utilisateurs: 10,
    anormau:15},
]; 
  

    return(
         <div className="w-full p-6 bg-white shadow rounded-2xl">
                      
                            <h2 className="text-lg font-semibold mb- text-black relative left-2">Statistique de DermaScan IA</h2>
                            <ResponsiveContainer width="100%"height={300}>
                                
                                  <LineChart data={data}
                                   margin= {{ top:30, right:10,
                                                left: 5, Bottom: 30
                                           }}>
                                  
                                    <CartesianGrid strokeDasharray="33"/>
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                       <Line 
                                    dataKey="analyses"
                                    type="monotone"
                                    stroke="#3b82f6"
                                    name="Analyses effectuees"
                                    strokeWidth={2}
                                   dominantBaseline={{r:4}}
                                    activeDot={{r:6 }}
                                    />
                                     <Line
                                      dataKey="utilisateurs"
                                    type="monotone"
                                    stroke="#10b981"
                                    name="utilisateurs inscrits"
                                    startOffset={2}
                                     dominantBaseline={{r:4}}
                                    activeDot={{r:6 }}
                                    />
                                     <Line 
                                     dataKey="anormau"
                                    type="monotone"
                                    stroke="red"
                                    name="resultats anormaux"
                                    startOffset={2}
                                    dominantBaseline={{r:4}}
                                    activeDot={{r:6 }}
                                    />
                                  </LineChart>
                            </ResponsiveContainer>
                        </div>
    )
}