import express from 'express'
const productRoute = express.Router()

var products = [
    {
        "id":1,
        "productName" : "apple"
    },
    {
        "id":2,
        "productName" : "orage"
    },
    {
        "id":3,
        "productName" : "pineapple"
    }
]

productRoute.get('/',(req,res)=>{

    const response = {
        statusCode:200,
        statusMessage:"success",
        data:  products

    }

    res.send(response)
})

productRoute.get('/',(req,res)=>{

    const { id } = req.query

    const findProduct = products.filter(value => value.id === id)
    
    const response = {
        statusCode:200,
        statusMessage:"success",
        data: findProduct
    }

    res.send(response)
})

productRoute.get('/:produtId',(req,res)=>{

    const { produtId } = req.params

    const findProduct = products.filter(value => value.id === produtId )
    
    const response = {
        statusCode:200,
        statusMessage:"success",
        data: findProduct
    }

    res.send(response)
})

productRoute.post('/add-Products',(req,res)=>{

    const payload = req.body
    
    products.push(payload)

    const response = {
        statusCode:201,
        statusMessage:"created",
        data: findProduct
    }
        
    res.send(response)
    
        
})

productRoute.put('/modify-product/:id',(req,res)=>{

    const {id} = req.params
    const modifiedPayload = req.body
    
    const updatedProduct = products.map((product) => {
        if(product.id == id)
            product = modifiedPayload

        return product
    }) 
    products = []    
    products = updatedProduct
    const response = {
        statusCode:201,
        statusMessage:"created",
        data: updatedProduct
    }

    res.send(response)
    
})
productRoute.delete('/remove-product/:id',(req,res)=>{

    const {produtId} = req.params
    const afterDeleteProductList =  products.filter((value.id != produtId))
    products = []
    products = afterDeleteProductList
   const response = {
        statusCode:200,
        statusMessage:"ok",
        data: deletedProduct
    }

    res.send(response)
})


export default productRoute