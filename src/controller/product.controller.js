import { 
        getallProductService,
        addProductService,
        findProductServce
    } from '../service/product.service.js'

export const getAllProduct = async (req,res) => {
    
    try{
        const data = await getallProductService()
        const response = {
            statusCode : 200,
            statusMessage:"scuccess",
            product:data
        }

        res.status(200).send(response)
    }   
    catch(error){
        res.status(400).send(error.message)
    }
   

}

export const addProduct = async (req,res) => {

    try{
        const data = await addProductService(req.body)
        res.status(200).send(data)
    }
    catch(error){
        res.status(400).send(error.message)
    }
    
    
}

export const findProduct = async (req,res) => {

    try{    
        console.log("req====>",req.query)
        const filterProduct = await findProductServce(req?.query?.price);
        
        res.send(filterProduct)
    }
    catch(error){

    }
}