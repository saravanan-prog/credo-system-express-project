
import express from 'express'
import 'dotenv/config';
import productRoute from './src/routes/product.route.js'
import { dbConnection } from './src/config/db.js'

const app = express()
app.use(express.json())


const PORT = process.env.PORT   /* Read from enviroment variables */

/* Router Middleware */
app.use('/products',productRoute)

app.listen(PORT,()=>{
    console.log("Your server is ready",PORT)
})