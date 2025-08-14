import Button from "../button";
import { data, Link } from "react-router-dom";
import { ArrowUpNarrowWide, UserCircle2Icon } from "lucide-react";
import { Clock } from "lucide-react";
import { ScanEye } from "lucide-react";
import { LucideLayoutDashboard } from "lucide-react";
import { UserPlus2Icon } from "lucide-react";
import { Facebook, Instagram, Twitter, } from "lucide-react";
export default function Inscription({image }){
    return (
      <div className="min-h-screen  flex flex-col " >
         <div className="sticky top-1 z-1">
         <nav className="flex justify-between items-center p-5 bg-blue-800 relative -top-3">
           <img src="src/assets/dermascan 2.png" className="h-10 w-10"/>
      <div className="text-xl font-bold text-white relative -left-75">
       DermaScan IA
      </div>
     
    <ul className="flex  gap-6 text-sm font-medium text-gray-800"> 
      <li><Link to="/Signin"><b> <button className=" border-3 text-white border-white w-full p-3 py-2  relative   cursor-pointer transition-colors duration-500">{Text="s'inscrire"}</button></b></Link></li>
     <li><Link to="/Connexion" ><b><button className="bg-white   py-2.5  p-3 relative  cursor-pointer transition-colors duration-500">{Text="se connecter"}</button></b></Link></li>
    </ul>
      </nav> 
      </div>
      <main className="flex flex-col md:flex-row shadow-xl mx-4 md:-20 my-8 rounded-xl overflow-hidden">
        <div className="bg-blue-700 text-white w-full h-180 md:w-1/2 p-10 flex flex-col justify-center">
       <b><h1 className="text-3xl md:text-5xl fon-bold mb-a text-white relative top-40" >Prenez soin de votre peau avec DermaScan IA</h1></b>
        <p className="mb-6 texr-sm md:text-base text-white relative top-43">Televersez une image de votre peau et obtenez une analyse instantanee grace a notre intelligence artificielle.</p>
        <b><h2 className="text-center text-black relative top-45 left-25 rounded-xl bg-white h-10 w-35">Notre mission</h2></b>
        <p className="relative top-50">Offrir a tous un outil inteligent et  accessiblble pour srveiller leur peau, prevenir les maladies 
          dermatologique et favoriser une meilleur santé cutanée, meme sans rendez-vous médical imédiat
        </p>
         <div className="relative top-10">
       <button className=" bg-white text-sm self-center text-black rounded-2xl h-20 w-45  relative left-21 top-60 hover:bg-blue-500 - shadow-xl">Lancer une analyse</button>
         <p className="relative  top-28 -left-7 text-center "> Commencez des maintenant Cliquez sur  </p>
       </div>
        <div className="flex gap-4 ">
             
              <div className=" w-full md:w-1/2 p-6 flex-col items-center justify-center">
              <div className="w-150 h-100  shadow-lg relative -top-100 left-99">
              <img src="src/assets/google-lens-maladie-peau.jpg" className="object-cover w-full h-  "/>
              <img src="src/assets/le-médecin-prend-des-photos-dun-grain-de-beauté-chez-un-patient.jpg" className="object-cover w-full h-  "/>
           
              </div>
              </div>
        </div>
        </div>
      </main>
      <div>
     </div>
     <div className="bg-gray-50 shadow rounded-2xl p-3">
      <div className="bg-white h-30 w-30 relative left-15 shadow "><UserCircle2Icon className="h-10 w-10 relative left-8 top-5 text-blue-900"/>
      <button> <p className="text-black relative top-8 left-7 text-xl">Profile</p></button>
      </div> 
     </div>
          
      <div className="bg-white h-30 w-30 relative left-65 -top-33 shadow  "><ScanEye className="h-10 w-10 relative left-8 top-5 text-red-500"/>
      <button> <p className="text-black relative top-5 -left-1 text-xl">lancer l'analyse</p></button>
      </div> 
     
          
      <div className="bg-white h-30 w-30 relative left-113 -top-63 shadow "><Clock className="h-10 w-10 relative left-8 top-5 text-yellow-500"/>
      <button> <p className="text-black relative top-8 left-3 text-xl">Historique</p></button>
      </div> 
     
      <div className="bg-white h-30 w-35 relative left-155 -top-93 shadow "><UserPlus2Icon className="h-10 w-10 relative left-12 top-5 text-green-500"/>
      <button> <p className="text-black relative top-5 left- text-xl">Consute dermatologue</p></button>
      </div> 

          
      <div className="bg-white h-30 w-30 relative left-210 -top-123 shadow "><LucideLayoutDashboard className="h-10 w-10 relative left-8 top-5 text-fuchsia-600"/>
      <button> <p className="text-black relative top-6 -left-1 text-xl">Tableau de bord</p></button>
      <div className="bg-blue-50 rounded-xl shadow-xl h-70 w-80 relative top-30 -left-65"><h1 className="bg-blue-700 text-lg relative left-17 top-10 h-10 w-45 text-center text-white"> Ce que nous faison</h1>
      <p className="text-center relative top-13">Grace a notre technologie avancee, DermaScan peux : widentifier les cutanées (acné, aczéma, taches etc.)
        Donner des indormations medicales fiables, proposer des conseils personnalise, orienter vers des solution ou traitements adaptes
      </p>
      </div>
       <div className="bg-blue-50 rounded-xl shadow-xl h-70 w-80 relative -top-40 -left-180"><h1 className="bg-blue-700 text-lg relative left-17 top-10 h-15 w-45 text-center text-white"> Pourquoi utiliser DermaScan IA?</h1>
      <p className="text-center relative top-13">Simple et rapide: prenez une photo, nous faisons le reste, 100% confidentiel: vos donnees sont secursees
        Base sur l'IA: Apprentissage automatique et precision, Accessible partout: Utilisable depuis votre smartphone
      </p>
      </div>
      </div> 
      <section className="bg-blue-50 py-12 px-6 md:px-20" id="about"  >
       <div className="max-w-6xl mx-auto flex flex--col md:flex-row items-center gap-10"   >
        <div className="w-full md:w-1/8 space-y-4">
           <img src="src/assets/IMG-20230608-WA0009.jpg" className="w-full h-auto rounded-2xl shadow-lg object-cover"/>
            <img src="src/assets/IMG-20230617-WA0002.jpg" className="w-full h-auto rounded-2xl shadow-lg object-cover"/>
            <img src="src/assets/IMG-20230608-WA0007.jpg" className="w-full h-auto rounded-2xl shadow-lg object-cover"/>
        </div>
         <div className="w-full md:w-2/3" >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
         A propos de moi
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
           De son vraix nom DJOFANG NGANKOU PATRICK WATSON 1ER est née le 13 juin 2001 à NDOUNGUE dans la region du LITORA département du MOUNGO<br/>
          grandi dans la ville de NKONGSAMBA oû il fait ses etude primere et segondaire pationner dart musicale ou il ebute sa cariere depui 2020 d'ou il s'atribu le nom de WATSON 1ER nom qui valorise son apqrtenace a l'albinisme.
          Après l'optention de son baccaloreat au lycée bilingue de NKONGSAMBA il poursuit ses etude a l'IAI CAMEROUN ou il tombe amoureur des meties du numerique (MTIC) ou il ccreille
          le projet <strong>DermaScan IA </strong> qui represente son engagement a créer une solution accessible et inteligente pour aider en particulier sa comunoté albinos a prendre soin de leur peau depui chez eux
          </p>
          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Grace a une interface intuitive, des analyse assistées par IA et des consultations a distance, il
            souhaite faciliter l'accès aux soins dermatologiques pour tous.
          </p>
          <p className="mt-4 italic text-gray-500 text-sm leading-relaxed">
            "La santé de la peau de doit pas etre un luxe, mais un droit accessible a tous."
          </p>
         </div>
       </div>





      </section>
      <footer className="bg-gray-900 text-gray-200  mt-10 borde-t py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="mb-6 md:mb-0 flex items-start space-x-4">
         <img src="src/assets/dermascan 2.png" className="w-12 h-12 object-contain"></img>
        <div>
          <h3 className="text-lg fon-seninbold mb-1">DermaScan IA</h3
          ><p className="txt-sm">
            Bafoussam <br/>
            watson1er@gmail.com<br/>
           +237 681 15 32 93
          </p>
          </div>  
          </div>
          <div className="flex space-x-4 text-2xl mb-4 mb:mb-0 relative -top-5 ">
            <a href="#" className="hover:text-blue-600 transition-all duration-300" title="Facebook"><Facebook/></a>
            <a href="#" className="hover:text-blue-400 transition-all duration-300" title="twitter"><Twitter/></a>
            <a href="#" className="hover:text-pink-600 transition-all duration-300" title="instagram"><Instagram/></a>
             </div>
           </div>
        <div className="mt-4 text-center text-xs text-gray-500">
          <a href="#" className="mx-2 hover:underline">Mention legales</a>
          <a href="#" className="mx-2 hover:underline">Politique de confidentialite</a>
          <div className="mt-6 text-center text-sm text-gray-400">
            droit reserves
          <Link to="/Contact" className="text-blue-400 hover:underline ml-1">Contact</Link>
          </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-full flexitems-center space-x-2 shadow-md hover:shadow-lg transition">
        <ArrowUpNarrowWide/>
        <span>Haut</span>           
          </button>
        </div>
        <div className="mt-6 text-center text-sm text-gray-400">
          <div className="text-sm mb-3 md:mb-0">
                <strong> DermScan IA</strong>Tous droits reserves
          </div>
        </div>
      </footer>
      </div>
      
    )
}