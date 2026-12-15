import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    productName : String,
    productprice: Number,
    productQty  : Number 
})


const productModel =  mongoose.model("products",productSchema)

export default productModel