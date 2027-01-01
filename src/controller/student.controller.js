import { addStudentservice,findControllerSerice } from "../service/student.service.js"

export const addStudentController = async (req,res) => {

    try{

        const data = await addStudentservice(req.body)
        res.status(201).send(
            {
                statusCode:201,
                message:"created",
                data:data
            }
        )
    }
    catch(error){
        throw error
    }
    

}


export const findStudentController = async (req,res) => {

    try{

        const data = await findControllerSerice(req?.query?.email)
        res.status(200).send(
            {
                statusCode:200,
                message:"success",
                data:data
            }
        )
    }
    catch(error){
        throw error.message
    }
    

}