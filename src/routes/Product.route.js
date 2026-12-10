import express from 'express'
const productRoute = express.Router()

import {
    getAllProducts,
    getProduct,
    insertProduct,
    modifyProduct,
    removeProduct
} from '../controller/Product.controller.js'

productRoute.get('/',getAllProducts)
productRoute.get('/:produtId',getProduct)
productRoute.post('/add-Product',insertProduct)
productRoute.put('/modify-product/:produtId',modifyProduct)
productRoute.delete('/remove-product/:id',removeProduct)


export default productRoute