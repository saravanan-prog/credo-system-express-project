import express from 'express'
const productRoute = express.Router()

import {
    getAllProducts,
    getProduct,
    insertProduct,
    modifyProduct
} from '../controller/Product.controller'

productRoute.get('/',getAllProducts)
productRoute.get('/:produtId',getProduct)
productRoute.post('/add-Product',insertProduct)
productRoute.put('/modify-product/:produtId',modifyProduct)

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