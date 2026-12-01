import express from 'express'
import dotenv from 'dotenv'
import authRouter from './src/routes/Auth.route.js'
import DashboardRoute from './src/routes/Dashboard.route.js'


const app = express()
app.use(express.json())
dotenv.config()


const PORT = process.env.PORT   /* Read from enviroment variables */

/* Router Middleware */
app.use('/auth/',authRouter)
app.use('/dashboard',DashboardRoute)

app.listen(PORT,()=>{
    console.log("Your server is ready",PORT)
})