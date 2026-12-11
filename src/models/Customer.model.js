import mongoose from "mongoose";

/* Schema creation */

const CustomerSchema =  new mongoose.Schema({
    customer_name      : String,
    customer_email     : String,
    customer_password  : String,
    createdAt          : Date
})


/* Model creation */

const CustomerModel = mongoose.model(
    "customers",
    CustomerSchema
)

export default CustomerModel