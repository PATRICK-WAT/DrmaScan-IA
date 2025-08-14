
import userSchema from "../models/userr.models.js"
export const createUser = async (user) =>{
    return await userSchema.create(user);
}
const getAllUsers =  async  () =>{
    return await userSchema.find();
}
const getUserById = async (id) =>{
    return await userSchema.findById(id);
}