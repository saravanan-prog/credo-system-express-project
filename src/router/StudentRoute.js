import express from 'express'
import { addStudentController,findStudentController } from '../controller/student.controller.js'
const Router = express.Router()


Router.post("/add-student",addStudentController)
Router.get("/find-student",findStudentController)

export default Router