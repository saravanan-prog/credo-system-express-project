import { 
        getallProductService,
        addProductService,
        searchProductService,
        productDashboardService
    }  from '../service/product.service.js'

export const getAllProduct = async (req,res) => {
    
    try{

       const page = Number(req.query.page) || 1



        const productlist = await getallProductService(page)
        const response = {
            statusCode : 200,
            statusMessage:"scuccess",
            product: productlist
        }

        res.status(200).send(response)



    }   
    catch(error){
        res.status(400).send(error.message)
    }
   

}

export const addProduct = async (req,res) => {

    try{
        const insertedProduct = await addProductService(req.body)

        const response = {
            statusCode : 201,
            statusMessage:"scuccess",
            product: insertedProduct
        }

        res.status(201).send(response)
    }
    catch(error){
        res.status(400).send({
            statusCode: 400,
            statusMessage: "failed",
            message: error.message
        });
    }
    
    
}

export const searchProduct = async (req,res) => {

    try{    
        const productname = req?.query?.name

        const filterProduct = await searchProductService(productname);

         if (filterProduct.length === 0) {

            return res.status(404).send({
                statusCode: 404,
                statusMessage: "failed",
                message: "Product not found"
            });
        }

        const response = {
            statusCode: 200,
            statusMessage: "success",
            product: filterProduct
        };

        res.status(200).send(response);
        
       
    }
    catch(error){

         res.status(500).send({
            statusCode: 500,
            statusMessage: "failed",
            message: error.message
        });
    }
}


export const productDashboard = async (req,res) => {
    try{
        console.log("controller reached")
        const totalProducts = await productDashboardService()

         const response = {
            statusCode: 200,
            statusMessage: "success",
            totalProducts: totalProducts
        };

        res.status(200).send(response);
    }
    catch(error){
        res.send(error)
    }
}