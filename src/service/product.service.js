import productModel from "../models/Product.model.js"

export const getallProductService = async () => {

    try{
         return  await productModel
                       .find()
                       .select("-_id -__v")
    }
    catch(error){
        return error
    }
}

export const addProductService = async (product) => {
    console.log("Add product service reached...")
    const productData = {
        productName : product.name,
        productprice: product.price,
        productQty  : product.qty
    }

    return await 
            productModel
            .create(productData)
    
    
}

export const findProductServce = async (price) => {

   let count = await productModel.countDocuments({"productName":"apple"})
   let productCount = await productModel.countDocuments()

   console.log("appleCount===>",count)
   console.log("total product===>",productCount)

   return  await productModel
            .where("productprice")
            .gt(price)   

}