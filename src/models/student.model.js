import mongoose from "mongoose";


const studentSchema = mongoose.Schema(
    {
        studentname: {
            type:String,
            required:[true,"student name is manditory"]
        },
        studentEmail:{
            type:String,
            required:[true,"student email is required"],
        },
        address:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"studentAddress"
        }
    }
)


const studentModel = mongoose.model("student",studentSchema)
export default studentModel