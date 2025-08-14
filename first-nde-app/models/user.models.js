import mongoose  from "mongoose";
const schema = mongoose.Schema;
const userSchema = new schema({
firstName: {
    type: String,
    required: true
},
lastName:{
    type: String,
    required: true
},
email: {
    type: String,
    required: true,
    unique: true
},
password:{
    type: String,
    required: true
},
createdAt: {
    type: Date,
    default: Date.now
}

});
