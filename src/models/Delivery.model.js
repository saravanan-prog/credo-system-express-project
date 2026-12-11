import   Mongoose  from "mongoose";

const DeliverySchema = new Mongoose.Schema(
    {
        orderDetails:{
            order_id: Number,
            order_name: String,
            qty:Number
        },
        customerDetail:{
            id:Number,
            customer_name:String,
            mobile_number:Number
        },
        deliveryStatus:String,
        devliveryTime: Date
    }
)

const DevliveryModel = Mongoose.model(
    "Delivery",
    DeliverySchema
)

export default DevliveryModel
