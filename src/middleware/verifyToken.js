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
            res.status(500).send(error.message)
        }
    }
    else{
        res.status(404).send("token is missing")
    }

}

export default verifyToken