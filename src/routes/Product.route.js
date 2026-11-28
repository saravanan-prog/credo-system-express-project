import express from 'express'
const productRoute = express.Router()

var productList = [
    {
        productId : 1,
        productName: "apple"
    },
    {
        productId : 2,
        productName: "orange"
    },
    {
        productId : 3,
        productName: "grapes"
    }
]


productRoute.get('/',(req,res)=>{

    const response = {
        statusCode:200,
        statusMessage:"success",
        data: productList
    }

    res.send(response)
})

productRoute.get('/',(req,res)=>{

    const { id } = req.query

    const findProduct = productList.filter(value => value.id === id)
    
    const response = {
        statusCode:200,
        statusMessage:"success",
        data: findProduct
    }

    res.send(response)
})

productRoute.get('/:produtId',(req,res)=>{

    const { produtId } = req.params

    const findProduct = productList.filter(value => value.id === produtId )
    
    const response = {
        statusCode:200,
        statusMessage:"success",
        data: findProduct
    }

    res.send(response)
})

productRoute.post('/add-Products',(req,res)=>{
    const product = req.body
    
    productList.push(product)
    const response = {
        statusCode:201,
        statusMessage:"created",
        data: product
    }
        
    res.send(response)
    
        
})

productRoute.put('/modify-product/:produtId',(req,res)=>{

    const { produtId } = req.params
    const modifiedPayload = req.body
    
    const updatedProduct = productList.map((product) => {
        if(product.productId == produtId)
            product = modifiedPayload

        return product
    }) 
    productList = []    
    productList = updatedProduct
    const response = {
        statusCode:201,
        statusMessage:"created",
        data: updatedProduct
    }

    res.send(response)
    
})
productRoute.delete('/remove-product/:id',(req,res)=>{

    const {produtId} = req.params
    const afterDeleteProductList =  productList.filter((value.productId != produtId))
    productList = []
    productList = afterDeleteProductList
   const response = {
        statusCode:200,
        statusMessage:"ok",
        data: deletedProduct
    }

    res.send(response)
})


export default productRoute