import { Schema,model } from "mongoose";

const MessageSchema = new Schema({
    message:{
        type:String,
        require:true
    },
    username:{
        type:String,
        require:true
    },
    sendedAt:{
        type:Date,
        default:Date.now()
    }
});

const userSchema = new Schema({
    username:{
        type:String,
        unique:true,
        require:true,
        trim:true
    },
    password:{
        type:String,
        require:true,
    },
    roomid:{
        type:String,
        default:"None",
    }
    },
    {
        timestamps:true
    }
);


const roomSchema = new Schema({
    code:{
        type:String,
        require:true,
        unique:true
    },
    messages:{
        type:[MessageSchema]
    },
    users:{
        type:[{
            username:{type:String,require:true},
            joinedAt:{type:Date,default:Date.now()}
        }]
    }
})

export const user = model("user",userSchema); 
export const room = model("room",roomSchema);
