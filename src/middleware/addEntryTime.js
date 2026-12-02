 const addEntryTime = (req,res,next) =>{

    if(req.method ==="POST"){
        req.body.createdAt = new Date()
    }
  
    next()

}

export default addEntryTime