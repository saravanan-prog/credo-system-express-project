import jwt from 'jsonwebtoken'
import userModel from '../models/user.model.json' with {type:"json"}

export const authLoginService = (payload) => {

    const {username,password} = payload

    const userCheckPayload = userModel.find( user => user.email === username && user.password === password )

    if(userCheckPayload != undefined){
        const token = jwt.sign(
            userCheckPayload,
            "Akuma-matata",
            {expiresIn:'2h'}
        )

        return token
    }
    else{
        return "Profile not found"
    }
    
}