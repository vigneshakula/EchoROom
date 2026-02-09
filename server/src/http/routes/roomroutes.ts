import {room,user} from "../../models/model"

import express from "express";
import { getMessages } from "../utils/utils";

const router = express.Router();

router.get("/:id/messages",(req,res)=>{
    try{
        const {id} = req.params;
        const messages = getMessages(id);
        if (!messages){
            throw new Error("room not found");
        }
        res.status(200).json({messages});
    }
    catch{
        res.status(401).json({error:"Roomid not found"});
    }
})

export default router;