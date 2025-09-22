import mongoose  from "mongoose";

const recordSchema = new mongoose.Schema({
   userId:{
     type: String,
     require: true
   },
   title:{
    type: String,
    require: true
   },
   amount:{
    type: Number,
    require: true
   },
   category:{
    type:String,
    require:true
   },
   createAt:{  //time 
    type:Date,
    default:Date.now
   }
})
mongoose.model('record', recordSchema)

