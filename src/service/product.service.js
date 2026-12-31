import productModel from "../models/Product.model.js"

export const getallProductService = async (page) => {
    const limit = 5
    const skip = (page - 1) * limit

    try{
         return  await productModel
                       .find()
                       .skip(skip)
                       .limit(limit)
                       .select("title price rating")
                       
                      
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

export const productDashboardService = async () => {
    try{
        console.log("Service file reached")

        const count = await productModel.countDocuments()
       
        return {
            "totalProduct" : count
        }
    }
    catch(error){
       throw error
    }
}