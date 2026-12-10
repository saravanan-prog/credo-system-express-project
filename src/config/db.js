import mongoose from "mongoose"

const databaseUrl = process.env.DATABASEURI
const databaseName = process.env.DATABASE_NAME
const connectionUrl = `${databaseUrl}${databaseName}`

console.log("connection url ====>",connectionUrl)

export async function dbConnection(){

    try{
        const connect = await mongoose.connect(connectionUrl)
        console.log("Mongoose connected succesfully====>",connect.connection.host)
    }
    catch(error){

        console.log("Error:", error.message);
    }
}   

dbConnection()