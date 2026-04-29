import mongoose from "mongoose";
const productschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    description:{
        type:String,
        required:true
    }

})


const productmodel=mongoose.model('product',productschema)
export default productmodel
