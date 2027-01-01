import studentAddressModel from "../models/studentAddress.model.js"
import studentModel from "../models/student.model.js"

export const addStudentservice = async (student) => {


    try {
        const { street, area, pincode } = student?.address

        const address = await studentAddressModel.create(
            {
                streetname: street,
                area: area,
                pincode: pincode
            }
        )

        const studentRec = await studentModel.create(
            {
                studentname: student?.studentname,
                studentEmail: student?.studentemail,
                address: address?._id
            }
        )

        return studentRec
    }
    catch (error) {
        throw error.message
    }

}


export const findControllerSerice = async (email) => {


    try {



        const student = await studentModel.find()
            .where("studentEmail")
            .eq(email)
            .populate("address")



        return student
    }
    catch (error) {
        throw error.message
    }

}