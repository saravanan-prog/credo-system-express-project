import express from 'express'
const DashboardRoute = express.Router()
import { walletcontroller } from '../controller/Dashboard.controller.js'
import verifyToken from '../middleware/verifyToken.js'

/* Route-level Middleware - verifyToken **/
DashboardRoute.get('/wallet',verifyToken, walletcontroller )


export default DashboardRoute