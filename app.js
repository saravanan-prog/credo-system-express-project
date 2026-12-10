import express from 'express'
import dotenv from 'dotenv'
import authRouter from './src/routes/Auth.route.js'
import DashboardRoute from './src/routes/Dashboard.route.js'
import loggerMiddleware from './src/middleware/loggerMiddlware.js'
import addEntryTime from './src/middleware/addEntryTime.js'

import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'


const app = express()
dotenv.config()
const PORT = process.env.PORT   /* Read from enviroment variables */

/* Built in Middle ware */
app.use(express.json())
app.use(express.urlencoded({extended:true}))


/* Third middleware */
app.use(cors({ origin: "http://localhost:5173/" }))
app.use(morgan("dev"))
app.use(helmet())



/* Custom Middle ware */
app.use(addEntryTime)
app.use(loggerMiddleware)


/* Router Middleware - Mounting*/
app.use('/auth/',authRouter)
app.use('/dashboard',DashboardRoute)


// 404 middleware (Unknown routes)
app.use((req, res, next) => {

    var error = {}
    error.statusCode = 404;
    error.message = "Invalid Route"
    next(error);

});


// Error middleware
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        success: false,
        message: err.message
    });

});



app.listen(PORT,()=>{
    console.log("Your server is ready",PORT)
})