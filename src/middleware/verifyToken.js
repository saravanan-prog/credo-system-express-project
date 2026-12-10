import  jwt  from "jsonwebtoken"
 
 const verifyToken = (req,res,next) => {

    const token = req.headers.authorization.split(' ')[1]
    if(token != undefined) {

        try{
            const data = jwt.verify(
                token,
                "Akuma-matata"
            )
            next() // 
        }
        catch(error){
            next(error)
        }
    }
    else{
        next({message:"token is missing"})
    }

}

export default verifyToken