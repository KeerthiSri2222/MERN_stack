import express from 'express'
const app=express()
app.set("view engine","ejs")
app.set("views","views")
app.listen(8080,()=>{
    console.log("Server is running on port 8080")
})
app.get("/",(req,res)=>{
    res.render("register")
})