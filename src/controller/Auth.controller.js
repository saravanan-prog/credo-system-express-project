
import { authLoginService } from "../service/AuthLogin.serice.js"

export const AuthloginController = (req,res) => {

    const responseData = authLoginService(req.body)

    if(responseData === "Profile not found"){
        res.status(404).send(
            {
                statuscode: 404,
                statusMessage : responseData
            }
        )
    }
    else{
        res.status(200).send(
            {
                statuscode: 200,
                statusMessage : 'OK',
                token : responseData
            }
        )
    }

        
    
}