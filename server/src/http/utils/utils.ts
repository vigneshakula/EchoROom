import jwt from "jsonwebtoken";
import {JWT_SECRET_KEY } from "../../config/config";
import {user,room} from "../..//models/model"

export function generateToken(username:string){
    if (!JWT_SECRET_KEY){
        throw new Error("Token missed in environment variable");
    }
    const token = jwt.sign({
        username
    },JWT_SECRET_KEY);
    return token;
}

export async function getUser(username:String){
    const res = await user.findOne({username});
    return res;
}

export async function getMessages(roomid:string){

    const data = await room.findOne({code:roomid});
    if (!data){
        return undefined;
    }
    return data.messages;
}