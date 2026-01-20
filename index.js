import express from 'express';
import 'dotenv/config';
import razorpay from './RazorpayConfig.js';
import { connectionDB } from './db.js';
import OrderModel from './schema/OrderModel.js';
import crypto  from 'crypto';

const app = express();


app.use(express.json());

app.get("/",(req,res)=>{
    res.json("Server check");
});

app.post("/create-order",async (req,res)=>{
    try{
        const {amount,userName} = req.body; //

        const Razorpayorder = await razorpay.OrderModel.create({
            amount:amount*100,
            currency :"INR",
            receipt:"order_recptid" + Date.now(),
        });
        const order = await OrderModel.create({
            userName,
            razorpayOrderId: Razorpayorder.id,
            amount,
            currency:"INR",
            status:"PENDING"
        })

        res.status(200).json({
            Razorpayorder,
            orderId: order._id,
        })
        // res.status(200).json(order);
    }catch(err){
        res.status(500).json({error:"Order creation failes"})
    }
});

//payment veriication 
app.post("/verify-order",(req,res)=>{
    const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    }= req.body;

    // const  = 
    const signature = crypto.createHmac("sha256",
        process.env.RAZORPAY_KEY_SECRET
    ).update(body)
    .digest("hex");

})

//Create ORder ENd point 

app.post("/create-order",(req,res)=>{
    const {} =req.body;
});

connectionDB();

app.listen(4000,()=>{
    console.log(`Server is running on port ${process.env.PORT}`)
});