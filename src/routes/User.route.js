import express from 'express'
const userRoute = express.Router()


var userList = [
    {
        userid :1,
        userName : "saravanan",
        email:"saravanan@gmail.com",
        phone: 9122585648
    },
    {
        userid :2,
        userName : "Rajesh",
        email:"rajesh@gmail.com",
        phone: 8122484898
    }
]

userRoute.get('/',(req,res)=>{

    const response = {
        statusCode:200,
        statusMessage:"success",
        data: userList
    }

    res.send(response)
})

userRoute.get('/',(req,res)=>{

    const { id } = req.query

    const fetchUser = userList.filter(value => value.id === id)
    
    const response = {
        statusCode:200,
        statusMessage:"success",
        data: fetchUser
    }

    res.send(response)
})

userRoute.get('/:userId',(req,res)=>{

    const { userId } = req.params

    const fetchUser = userList.filter(value => value.id === userId )
    
    const response = {
        statusCode:200,
        statusMessage:"success",
        data: fetchUser
    }

    res.send(response)
})

userRoute.post('/add-user',(req,res)=>{
    const user = req.body
    
    userList.push(user)
    const response = {
        statusCode:201,
        statusMessage:"created",
        data: userModel
    }
        
    res.send(response)
    
        
})

userRoute.put('/modify-user/:userId',(req,res)=>{

    const { userId } = req.params
    const modifiedPayload = req.body
    
    const updatedUserList = userList.map((user) => {
        if(user.id == userId)
            user = modifiedPayload

        return product
    }) 
    userModel = []    
    userModel = updatedUserList
    const response = {
        statusCode:201,
        statusMessage:"created",
        data: updatedProduct
    }

    res.send(response)
    
})
userRoute.delete('/remove-user/:userId',(req,res)=>{

    const {userId} = req.params
    const filteredUserList =  userList.filter((value.id != produtId))
    userModel = []
    userModel = filteredUserList
   const response = {
        statusCode:200,
        statusMessage:"ok",
        data: userModel
    }

    res.send(response)
})


export default userRoute