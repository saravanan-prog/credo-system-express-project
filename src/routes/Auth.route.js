import express from 'express'
const authRouter = express.Router()
import { AuthloginController } from '../controller/Auth.controller.js'

authRouter.post("/login",AuthloginController)


export default authRouter