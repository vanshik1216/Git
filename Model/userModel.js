const mongoose=require('mongoose')
const schema=mongoose.Schema;
const user=new schema({
    name:String,
    age:{
        type:Number
    }
})
module.exports=mongoose.model("User",user);