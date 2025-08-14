import express from'express';
import dotenv from'dotenv-flow'
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import { dbconfig } from './db.config.js';
import  userRoutes  from './routes/userRoutes.js';

process.env.MODE_ENV = 'local'
dotenv.config();
const app = express()
   app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
const url =`mongodb://${dbconfig.dbhost}:${dbconfig.dbport}/${dbconfig.dbname}`
mongoose.connect(
    url,
    {useNewUrlParser: true }
)
.then(()=> console.log("connecter a la base de donner"))
.catch(err => console.log(err))
app.use('/api/user', userRoutes);
app.get('/', (req,res) =>{
    res.send('hello world')
 
})

app.listen(process.env.PORT,() => {
    console.log("le port a bient excuter"+process.env.PORT)
})

