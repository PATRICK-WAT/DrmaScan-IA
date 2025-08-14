export default function Reini (){
  return(
    
<div className="min-h-screen flex items-center justify-center px-4 bg-blue-800">
    <div>
<div className="w-full mai-w-md bg-white p-6 rounded-2xl shadow-lg ">
    <h2 className="text-2xl font-bold text-centermb-4 ">Reinitialiser le mot de pass</h2>
    <form className="space-y-4 relative top-3">
        <div>
            <label className="block text-sm font-medium text-gray-700">
          Nouveau mot de pass
            </label>
            <input
            type="password " id="password" 
          
                className="mt-1 block w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-blue-500"
                placeholder="Nouveau mot de passe"
            />
        </div>
  <div>
            <label className="block text-sm font-medium text-gray-700">
          Confirmer le mot de pass
            </label>
            <input
            type="password " id="password" 
                className="mt-1 block w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-blue-500"
                placeholder="confimez mode passe"
            />
            </div>
            <button type="sudmit"className="w-full bg-blue-600 text-whte py-2 rounded-xl hover:bg-blue-700 transition">
            reinitialisation
            </button>
    </form>
    </div>
</div>
</div>
    )
}