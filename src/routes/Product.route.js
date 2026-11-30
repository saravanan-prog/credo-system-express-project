import express from 'express'
const productRoute = express.Router()

var productList = [
    {
        "productId": 1,
        "productName" : "apple"
    },
    {
        "productId": 2,
        "productName" : "orange"
    }
]


productRoute.get('/',(req,res)=>{

    const {proudctId} = req.query

    
    if(proudctId != undefined){

        const response = {
            statusCode:200,
            statusMessage:"success",
            data: productList.filter(
                (proudct) => proudct.productId == proudctId
            )
        }
        res.status(200).send(response)

    }
    else {
        console.log("Product list====>",productList)
        const response = {
            statusCode:200,
            statusMessage:"success",
            data: productList
        }

        res.status(200).send(response)
    }
})


productRoute.get('/:produtId',(req,res)=>{
    

    const { produtId } = req.params

    const findProduct = productList.filter(
        value => value.productId == produtId 
    )

    if (findProduct.length === 0) {
        return res.status(404).send({
            statusCode: 404,
            statusMessage: "No Product Available",
            data: null
        });
    }

    
    const response = {
        statusCode: 200,
        statusMessage:"success",
        data: findProduct
    }


    res.status(200).send(response)
})

productRoute.post('/add-Products',(req,res)=>{

    const productPayload = req.body
    
    const responseData = productModel.push(productPayload)

    const response = {
        statusCode:201,
        statusMessage:"created",
        data: responseData
    }
        
    res.status(201).send(response)
    
        
})

productRoute.put('/modify-product',(req,res)=>{

    const {produtId} = req.params
    const modifiedPayload = req.body

    const productAvailable = productModel.some((product) => {
        return product.productId == produtId
    }) 

    if(!productAvailable){
        const response = {
            statusCode:400,
            statusMessage:"No content"
        }
        res.status(400).send(response)
    }

   
    

    
    const updatedProduct = productModel.map((product) => {
        if(product.produtId == produtId)
            product = modifiedPayload

        return product
    }) 

    productModel = []    
    productModel = updatedProduct
    const response = {
        statusCode:200,
        statusMessage:"ok",
        data: updatedProduct
    }

    res.send(response)
    
})
productRoute.delete('/remove-product/:id',(req,res)=>{

    const {produtId} = req.params
    const afterDeleteProductList =  productModel.filter((value.id != produtId))
    productModel = []
    productModel = afterDeleteProductList
   const response = {
        statusCode:200,
        statusMessage:"ok",
        data: deletedProduct
    }

    res.send(response)
})


export default productRoute