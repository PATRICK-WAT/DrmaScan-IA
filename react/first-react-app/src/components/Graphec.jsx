
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function Graphec(){
   const data= [
    {name: "Analyses effectué",
     value: 400
    },
     {name: "Resulta anormaux",
     value: 200
    },
     {name: "Utilisateur inscrit",
     value: 300
    },
   ];
   const COLORS =
   [
    "blue",
    "red",
    "green"
   ];
    return(
       <div className=" justify-center">
         <PieChart width={300} height={300}>
         <Pie data={data}
         cx="50%"
         cy="50%"
        outerRadius={120}
        fill="#8884d8"
        datakey="value"
           label
         >
        {data.map((entry,index)=>(
        <Cell
        key={`cell-${index}`}
        fill={COLORS[index %
      COLORS.length
        ]}
        />
        ))}
         </Pie>
         <Tooltip/>
         <Legend/>
        </PieChart>
       </div>
    )
}


