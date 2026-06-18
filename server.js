const express = require("express")

const app = express()

const port = 3000
app.use(express.json())
app.get("/",(req,res)=>{
    try {
        res.status(200).send("server working")
    } catch (error) {
        res.status(500).send(error)
    }
})
let user = [{name :"Sabri"}]
let order = [{orderList : "onion"}]

app.get("/users",(req,res)=>{
    try {
        console.log(user)
        res.status(200).json({message : `Here is the list of all users. `,data : user})
    } catch (error) {
        res.status(500).send(error)
    }
})
app.post("/users",(req,res)=>{
    try {
        const {name} =req.body
      const newUser = {name}
      user.push(newUser)
    res.status(201).json({message : `A new user has been created.`, data : newUser})
    } catch (error) {
         res.status(500).send(error)
    }
})

app.get("/order",(req,res)=>{
    try {
        res.status(200).json({message: `Here is the list of all orders.`, data : order})
    } catch (error) {
        res.status(500).send(error)
    }
})
app.post("/order",(req,res)=>{
   try {
    const {orderList}= req.body
    const newOrder = {orderList}
     
     order.push(newOrder)
     res.status(201).json({message: `A new order has been created.`, data : newOrder})
   } catch (error) {
    res.status(500).send(error)
   }
})
app.listen(port,()=>{
    console.log("server working")
})