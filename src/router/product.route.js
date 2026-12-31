import express from 'express'
import { 
    getAllProduct,
    addProduct,
    searchProduct,
    productDashboard

} from '../controller/product.controller.js'

const productRoute = express.Router()

productRoute.get("/",getAllProduct)
productRoute.post("/add-product",addProduct)
productRoute.get("/search-product",searchProduct)
productRoute.get("/productDashboard",productDashboard)

export default productRoute