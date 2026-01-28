


import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()

const userSchema = new mongoose.Schema({
    username:{type:String, required:true,unique:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    profilePicture:{type:String,default:''},
    bio:{type:String, default:''},
    gender:{type:String,enum:['male','female']},
    followers:[{type:mongoose.Schema.Types.ObjectId, ref:'User'}],
    following:[{type:mongoose.Schema.Types.ObjectId, ref:'User'}],
    posts:[{type:mongoose.Schema.Types.ObjectId, ref:'Post'}],
    bookmarks:[{type:mongoose.Schema.Types.ObjectId, ref:'Post'}]
},{timestamps:true});

//export const User = mongoose.model('User', userSchema);

userSchema.methods.generateToken=function(){

    try {
     return jwt.sign({
   
      userId:this._id.toString(),
     email:this.email,
      //isAdmin:this.isAdmin
      // nid:this.nid
     },
     
   process.env.JWT_SECRET,
   {
     expiresIn:"30d"
   }
   
   )
    } catch (error) {
     console.log(error)
    }
   
   }


export const User = mongoose.model('User', userSchema);








