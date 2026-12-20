import express from 'express'
import { 
    getAllProduct,
    addProduct,
    findProduct

} from '../controller/product.controller.js'

const productRoute = express.Router()

productRoute.get("/",getAllProduct)
productRoute.post("/add-product",addProduct)
productRoute.get("/search-product",searchProduct)

export default productRoute