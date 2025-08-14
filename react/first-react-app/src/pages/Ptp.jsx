export default function Otp(){
    return(
        <div className="min-h-screen flex itemes-center justify-center bg-gray-50">
         <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
            <h2 className="text-3xl font-bold mb-4 text-center text-indigo-600">
                verification OTP
            </h2>
            <p className="text-black text-sm mb-6 text-center">Entre le code a 6 chiffres envoye a votre adressa email</p>
            <form className=" space-y-5">
                 <input type="text" maxLength={6} value={Otp} onChange={(e) =>{
                    setOtp(e.target.value)
                 }

                  } className="max-w-full text-center px-4 py-3 border-1 rounded-xl text-xl tracking-widest bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
                  
                  <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
                    Verifier
                  </button>
            </form>
            <div className="txt-center mt-4"> 
                <button onClick={() =>
                alert("un nouveau code aete envoye")

                } className="tex-sm texte-indigo-600 hover:underline">
                    Renvoyer le code?
                </button>

            </div>
         </div>
        </div>
    )
}