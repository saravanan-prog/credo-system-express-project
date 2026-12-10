
import { walletService } from "../service/Dashboard.service.js"
import path from 'path'


export const dashboardPage = (req,res) => {
    const filePath = path.resolve('src/views/Dashboard.html')
    res.sendFile(filePath)
}


export const walletcontroller = async (req,res) => {
    const response = await walletService()

    res.status(200).send(response)
}