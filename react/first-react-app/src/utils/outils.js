import { UserCircle2Icon } from "lucide-react";
import { Clock } from "lucide-react";
import { ScanEye } from "lucide-react";
import { LucideLayoutDashboard } from "lucide-react";
import { UserPlus2Icon } from "lucide-react";
import { LucideCornerDownLeft } from "lucide-react";
  export const divis =[
        {
            id:1,
            name: 'Analises effectuees',
            value: 15,
           bg:'bg-purple-100 flex flex-col shadow-xl  lg:flex-row justify-between items-center px-3 py-4 rounded-lg  w-full md:w-[25%] mx-2 '
        },
          {
            id:3,
            name: 'Utilisateur inscrits',
            value: 12,
           bg:'bg-purple-100 flex bg-yellow-200 shadow-xl  flex-col md:flex-row justify-between items-center px-3 py-4 rounded-lg w-full md:w-[25%] mx-2'
        },
          {
            id:3,
            name: 'Resultas anormaux',
            value: 5,
           bg:'bg-purple-100 flex shadow-xl flex-col bg-red-200 md:flex-row justify-between items-center px-3 py-4 rounded-lg  w-full md:w-[25%] mx-2'
        },
    ]
     
    export const navbutton =[
        {
            image:LucideLayoutDashboard,
            text:" Tableau de Bord",
            nom: "/Dashbornd"
        },
        {
            image:ScanEye,
            text:"Lancer L'analyse",
            nom: "/Analyse"
        },
         {
            image:UserPlus2Icon,
            text:" Dermatoloque",
            nom: "/Dermatologue"
        }, 
        {
            image:Clock,
            text:"Historique",
            nom: "/Historique"
        },
        
         {
            image:UserCircle2Icon,
            text:"Profil",
            nom: "/Profile"
        },
        
    ]
   