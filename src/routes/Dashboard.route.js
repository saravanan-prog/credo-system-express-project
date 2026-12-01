import express from 'express'
const DashboardRoute = express.Router()
import { walletcontroller } from '../controller/Dashboard.controller.js'
import verifyToken from '../middleware/verifyToken.js'

console.log("Dashboard route working")

DashboardRoute.get('/wallet',verifyToken, walletcontroller )


export default DashboardRoute