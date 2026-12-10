import productModel from '../models/Product.model.json' with {type:"json"}

export const getAllProductService = () => {
    return productModel
}

export const getProductService = (productId) => {
    return productModel.filter(value => value.id === produtId )
}

export const addProductService = (product) => {
    return productModel.push(product)
}

export const updateProductSerice = (productId,payload) => {

    const updatedProduct = productModel.map((product) => {
        if(product.productId == productId)
            product = payload

        return product
    }) 
    productModel = []    
    productModel = updatedProduct
    return productModel
    
}

export const removeproductService = (productId) => {

    return   productModel.filter((value.productId != productId))
    
    
}