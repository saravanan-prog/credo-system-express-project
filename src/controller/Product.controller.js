import { addProductService, getAllProductService, getProductService, removeproductService, updateProductSerice } from "../service/Product.service.js"

export const getAllProducts = (req,res) => {

    const productList = getAllProductService()

    const response = {
        statusCode:200,
        statusMessage:"success",
        data: productList
    }

    res.send(response)
}


export const getProduct = (req,res) => {

    const productID = req.params.id
    const findProduct = getProductService(productID)
    const response = {
        statusCode:200,
        statusMessage:"success",
        data: findProduct
    }

    res.send(response)
}

export const insertProduct = (req,res) => {
    
    const product = req.body
    
    const data = addProductService(product)
    const response = {
        statusCode:201,
        statusMessage:"created",
        data: data
    }
        
    res.send(response)
}

export const modifyProduct = (req,res) => {
    
    const productId =  req.params.productId
    const product = req.body

    const data = updateProductSerice(productId,product)
    
    const response = {
        statusCode:201,
        statusMessage:"created",
        data: data
    }

    res.send(response)
}

export const removeProduct = (req,res)=>{

   const {produtId} = req.params
   const removedProduct = removeproductService(produtId)
   const response = {
        statusCode:200,
        statusMessage:"ok",
        data: removedProduct
    }

    res.send(response)
}