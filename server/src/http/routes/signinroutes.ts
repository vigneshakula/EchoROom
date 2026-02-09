import express, { Router } from "express";
import {z} from "zod";
import bcrypt from "bcrypt";
import {user,room} from "../../models/model";
import { error } from "node:console";
import {generateToken,getUser} from "../utils/utils";
const router = Router();

const signupSchema = z.object({
    username:z.string().min(3,"The username must be minimum 3 characters").max(20,"The username must be maximum 20 characters"),
    password: z
    .string()
    .min(8)
    .max(64)
    .regex(/[A-Z]/, "password Must contain at least one uppercase letter")
    .regex(/[a-z]/, "password Must contain at least one lowercase letter")
    .regex(/[0-9]/, "password Must contain at least one number")
    .regex(/[^a-zA-Z0-9]/, "password Must contain at least one special character")
});

router.post("/signup",async (req,res)=>{
    const isValidBody = signupSchema.safeParse(req.body);
    if (isValidBody.success){
        const {username,password} = req.body;
        const isUserExists = await getUser(username);
        if (isUserExists){
            //should add status codes later
            res.status(401).json({error:"username already exists"});
            return;
        }
        const hashedPassword = await bcrypt.hash(password,4);
        await user.insertOne({
                username,
                password:hashedPassword
        });
        res.status(200).json({msg:"account created succesfully"});
    }
    else {
        res.status(401).json({error:isValidBody.error.issues[0].message});
    }
});


router.post("/signin",async (req,res)=>{
    const isValidBody = signupSchema.safeParse(req.body);
    if (isValidBody.success){
         const {username,password} = req.body;
        const user = await getUser(username);
        if (!user){
            res.status(401).json({error:"username does not exists"});
            return;
        }
        const hashedPassword:string= user.password || "";
        const isPasswordMatch = await bcrypt.compare(password,hashedPassword);
        if (!isPasswordMatch){
            res.status(401).json({error:"Password did not match"});
            return;
        }
        const token = generateToken(username);
        res.status(200).json({msg:"logged succesfully",token,roomid:user.roomid});
    }
} )



export default router;