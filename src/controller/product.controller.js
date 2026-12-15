import { getallProductService,addProductService} from '../service/product.service.js'

export const getAllProduct = async (req,res) => {
    console.log("Get all product route is reached")

    const data = await getallProductService()

    const response = {
        statusCode : 200,
        statusMessage:"scuccess",
        product:data
    }

    res.status(200).send(response)

}

export const addProduct = async (req,res) => {
    
    const data = await addProductService(req.body)

    res.status(200).send(data)
}