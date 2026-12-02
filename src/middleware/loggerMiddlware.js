 const loggerMiddleware = (req,res,next) =>{

    console.log("Request Body ====>",req.body)
    console.log("Request Params====>",req.params)
    console.log("Request headers====>",req.headers)
    console.log("Request query=====>",req.query)
    console.log("Request metho=====>",req.method)
    next()

}

export default loggerMiddleware