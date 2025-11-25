const express=require('express')
const mongoose=require('mongoose')
const app=express()
app.use("/api/routes",require("./routes/userRoutes"));


const routes=require("./routes/blogrouter")
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/api/blogs",routes)
app.get("/",(req,res)=>{
    return res.json({
        success:true,
        message:"Api"
    })
})
mongoose.connect("mongod://127.0.0.1:27017/git").
then(()=>
console.log("mongoose connected"))

app.listen(5555,()=>{
    console.log("Server started")
})