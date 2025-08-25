const mongoose=require('mongoose');
const schema=new mongoose.Schema({
    roll:{
        type: Number,
        required:true,
         unique:true
     },

     name:{
        type:String,
        required:true
    },
    date:{
       type:String,
       required:true
    },
     score:{
         type: Number,
         required:true
     }

 })
 const Userdb = new mongoose.model('Userdb',schema);
 module.exports=Userdb;