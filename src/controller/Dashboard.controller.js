
import { walletService } from "../service/Dashboard.service.js"


export const walletcontroller = async (req,res) => {
    const response = await walletService()

    res.status(200).send(response)
}