 import { Link } from "react-router-dom"
 export default function Passe (){
    return(
        <div className=" min-h-screen flex items-center justify-cent px-4 relative left-65">
            <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-2xl">
<h2 className="text-2xl font-boldmb-4 tex-center">Mot de passe ouble</h2>
              <div className="text-green-600 text-center">
    Si l'adesse est correcte, un lien de reinitialisation a ete envoye a votre email            
              </div>
              <form  className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sn font-medium text-gray-700">
                        Adresse email
                        </label>
                     <input
                     type="email" id="email" 
                     onChange={(e) =>
                        setEmail(e.target.value)}
                        className="mt-1 block w-full px-4 py-2 border rounded-xlshadow-sm focus:ring-blue-500 focus:border-blue-500"
                     placeholder="exemple@email.com"
                     />
                </div>
              <Link to="/Passe"><button type="submit" className="w-fit bg-blue-600 text-white py-2 p-2  rounded-xl hover:bg-blue-700 transition">Emvyer le lien de reintialisation</button></Link>  
              </form>
            
            </div>
        </div>
    )
}