
import express from 'express'
import 'dotenv/config';
import { dbConnection } from './src/config/db.js'

import studentRouter from './src/router/StudentRoute.js'


const app = express()
app.use(express.json())
const PORT = process.env.PORT || 8000


app.use("/students",studentRouter)




app.listen(PORT,()=> console.log(`Your Port is ready,${PORT}`))

