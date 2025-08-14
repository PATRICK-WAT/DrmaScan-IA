import { Link } from "react-router-dom";
export default function Button({ Url, text,lien}){

return(
  
    <div className=" flex  flex-col md:flex-row gap-3 text-center cursor-pointer">
      <Url className=" text-white"/>
       <div className="text-white text-md text-semibold "><Link to={lien}>{text}</Link></div>
    
</div>
)   
}