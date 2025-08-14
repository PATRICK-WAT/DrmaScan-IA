import Button from "../button";
import { Link } from "react-router-dom";
export default function Followcarts({image, name, }){
return(
<div classNam="" > 
   
    <div className="text-white relative -top-150 -left-40 text-5xl "> <img src={name="src/assets/dermascan 2.png"}alt="user image"className="w-150 h-150 relative -top-38 left-55 "/>
    <b> <h1>Holla, </h1>   
        <h2>Welcom Back</h2></b>
        <p className="text-sm relative top-2">Hey, welcome back to your special place</p>
          <form className="max-w-lg mx-auto text-sm   ">
             <input className=" bg-white shadow appearance-none border runded relative -left-20 top-6 h-10 w-100  text-gray-700 mt-4"
            type= "email"
            placeholder="Email"
            />
             <input className="bg-white shadow appearance-none border runded relative -left-20 top-5 h-10 w-100  text-gray-700 mt-4"
            type= "password"
            placeholder="mot de passe"
            />
            <label className=" space-x-2 relative top-15 -left-120">
                <input type="checkbox" className="accent-pur placeholder-blue-600"/>
                <span className="text-sm">Remember me</span>
                </label> 
                <a href="#" className="text-sm relative top-7 left-46 ">Forgot password ?</a>
            <p className="relative top-32 -left-20">Don't have an account? {''}</p>
            <a href="#" className="relative top-27 left-18 text-sm">sign up</a>
        </form>
    </div>
    
</div>
)   
}