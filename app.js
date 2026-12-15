
import express from 'express'
import 'dotenv/config';
import { dbConnection } from './src/config/db.js'
import productRoute from './src/router/product.route.js';


const app = express()
app.use(express.json())
const PORT = process.env.PORT || 8000


app.use("/products",productRoute)




app.listen(PORT,()=> console.log(`Your Port is ready,${PORT}`))

