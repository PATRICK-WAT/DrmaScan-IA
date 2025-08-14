
import dotenv from "dotenv-flow";
dotenv.config()

export const dbconfig ={
    dbname: process.env.DBNAME,
    dbhost: process.env.DBHOST,
     dbport: process.env.DBPORT,
}