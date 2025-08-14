import { Dice1 } from "lucide-react";

export default function Comtaxt(){
    return(
        <div className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Contactez-nous</h2>
        <form className="space-y-6 bg-white shadow p-6 rounded-lg">
            <div>
                <label className="block text-sm fomt-medium text-gray-700"  >Adresse email</label>
                <input type="email" className="w-full mt-1 borderrounded-md"required/>
            </div>
           <div>
            <label className="block text-sm fon-medium text-gray-700">Message</label>
            <textarea rows="4" className="w-full mt-1 p-2 border rounded-md"/>
           </div>
           <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-200">Envyer</button>
        </form>
        </div>
    )
}