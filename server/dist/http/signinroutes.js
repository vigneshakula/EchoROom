"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const generateToken_1 = __importDefault(require("./utils/generateToken"));
const router = (0, express_1.Router)();
const signupSchema = zod_1.z.object({
    username: zod_1.z.string().min(3, "The username must be minimum 3 characters").max(20, "The username must be maximum 20 characters"),
    password: zod_1.z
        .string()
        .min(8)
        .max(64)
        .regex(/[A-Z]/, "Must contain at least one uppercase letter")
        .regex(/[a-z]/, "Must contain at least one lowercase letter")
        .regex(/[0-9]/, "Must contain at least one number")
        .regex(/[^a-zA-Z0-9]/, "Must contain at least one special character")
});
router.post("/signup", async (req, res) => {
    const isValidBody = signupSchema.safeParse(req.body);
    if (isValidBody.success) {
        const { username, password } = req.body;
        // const isUserExists = await getUser(username);
        // if (isUserExists){
        //     //should add status codes later
        //     res.json({error:"username already exists"});
        //     return;
        // }
        // const hashedPassword = await bcrypt.hash(password,4);
        // await client.user.create({
        //     data:{
        //         username,
        //         password:hashedPassword
        //     }
        // });
        res.json({ msg: "account created succesfully" });
    }
    else {
        res.json({ error: isValidBody.error.issues[0].message });
    }
});
router.post("/signin", async (req, res) => {
    const isValidBody = signupSchema.safeParse(req.body);
    if (isValidBody.success) {
        const { username, password } = req.body;
        // const user = await getUser(username);
        // if (!user){
        //     res.json({error:"username does not exists"});
        //     return;
        // }
        // const hashedPassword = user.password;
        // const isPasswordMatch = await bcrypt.compare(password,hashedPassword);
        // if (!isPasswordMatch){
        //     res.json({error:"Password did not match"});
        //     return;
        // }
        const token = (0, generateToken_1.default)(username);
        res.json({ msg: "logged succesfully", token });
    }
});
exports.default = router;
