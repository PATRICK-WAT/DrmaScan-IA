
export const addUser = async (req,res) =>{
    try{
console.log (req.body)
console.log("nous sommes dans la logique de creation de compte")
return res.json({message:"nous sommes dans la logique de creation de compte"})
// if (! req.boody.nam  ||! req.boody.email ||! req.boody.password){
//     return res.status(400).json({ err
//         :"La requete a ete mal formuler"
//     })
// }
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
}

