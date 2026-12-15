import productModel from "../models/Product.model.js"

export const getallProductService = async () => {

    return  await productModel.find().select("-_id -__v").skip(4)

}

export const addProductService = async (product) => {
    console.log("Add product service reached...")
    const productData = {
        productName : product.name,
        productprice: product.price,
        productQty  : product.qty
    }

    return await productModel.create(productData)
    
    
}