 import { UserCircle2 } from "lucide-react"
export default function Profile (){
    return(
        
        <div className="p-6 max-w-3xl mx-auto relative "> 
        
        <h1 className=" text-3xl font-bold mb-4 text-center relative top-2">
           <UserCircle2 className="h-25 w-25 relative -top-5 left-78 text-gray-400"/>
            Profil utlilisateur
        </h1>
        <div className="bg-white shadow-2xl rounded-lg p-6 ">
            <p className="mb-2"><strong>Nom d'utilisateur:</strong></p>
              <p className="mb-2"><strong>Email:</strong></p>
              <p className="mb-2"><strong>Telephone:</strong></p>
                  <p className="mb-2"><strong>Age:</strong></p>
                    <p className="mb-2"><strong>Couleur de peau:</strong></p>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
                    Modifier
                    </button>
        </div>
         <form className="bg-white shadow-md rounded-lg p-6 space-y-4">
        <div>
            <label htmlFor="" className="block font-semibold">Nom</label>
            <input type="text" name="nom" 
            className="w-full border px-3 py-2 rounded mt-1"
            />
        </div>
          <div>
            <label htmlFor="" className="block font-semibold">Email</label>
            <input type="email" name="email" 
            className="w-full border px-3 py-2 rounded mt-1"
            />
        </div>
          <div>
            <label htmlFor="" className="block font-semibold">Telephone</label>
            <input type="tel" name="phone" 
            className="w-full border px-3 py-2 rounded mt-1"
            />
        </div>
          <div>
            <label htmlFor="" className="block font-semibold">Age</label>
            <input type="number" name="agem" 
            className="w-full border px-3 py-2 rounded mt-1"
            />
        </div>
          <div>
            <label htmlFor="" className="block font-semibold">Couleur de peau</label>
            <input type="text" name="couleur de peau" 
            className="w-full border px-3 py-2 rounded mt-1"
            />
        </div>
        <div className="flex justify-between pt-4">
            <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">
                Sauvegarder
            </button>
            <button type="button" className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounde">
            Annuler
            </button>
        </div>
         </form>
        </div>
    )
}