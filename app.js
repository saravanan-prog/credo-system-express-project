
import express from 'express'
import 'dotenv/config';
import { dbConnection } from './src/config/db.js'

import CustomerModel from './src/models/Customer.model.js';
import DevliveryModel from './src/models/Delivery.model.js';


function addCustomer(){
  
    const customer = new CustomerModel({
        customer_name: "Kishore",
        customer_email:"kishore@gmail.com",
        customer_password:"kishore@123"
    })

    customer.save()
}

//addCustomer()

function insertCustomer(){
  
    CustomerModel.create({
        customer_name: "vimal",
        customer_age:25,
        customer_email:"vimal@gmail.com",
        customer_password:"vimal@123",
        createdAt: new Date()
    })

}
//insertCustomer()


async function createDelivery(){


    const delivery =  DevliveryModel.create(  {
        orderDetails:{
            order_id: 1141,
            order_name: "chicken Biriyani",
            qty:5
        },
        customerDetail:{
            id:5554585,
            customer_name:"saravanan",
            mobile_number:9123590396
        },
        deliveryStatus:"delivered",
        devliveryTime: new Date()
    })

    console.log("delivery====>",await delivery)
}

createDelivery()


