import productModel from "../models/Product.model.js"

export const getallProductService = async () => {

    try{
         return  await productModel
                       .find()
                       .select("-_id -__v")
    }
    catch(error){
        throw error
    }
}

export const addProductService = async (product) => {
   
    try{
        const productData = {
            productName : product.name,
            productprice: product.price,
            productQty  : product.qty
        }

        return await productModel
                        .create(productData)

    }
    catch(error){   
       throw error
    }   

}

export const searchProductService = async (productname) => {
    try {
        const product =  await productModel
                            .find()
                            .where("productName")
                            .equals(productname)
        
        return product;
    }

    catch(error){
       throw error
    }

}