import mongoose from "mongoose";


const studentAddressSchema = mongoose.Schema(
    {
        streetname: {
            type:String,
            required:[true,"street name required"]
        },
        area:{
            type:String,
            required:[true,"area required"],
        },
        pincode:{
            type: Number,
            required:[true,"pincode required"],
        }
    }
)


const studentAddressModel = mongoose.model("studentAddress",studentAddressSchema)
export default studentAddressModel