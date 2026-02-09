"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const bcrypt_1 = __importDefault(require("bcrypt"));
const model_1 = require("../../models/model");
const utils_1 = require("../utils/utils");
const router = (0, express_1.Router)();
const signupSchema = zod_1.z.object({
    username: zod_1.z.string().min(3, "The username must be minimum 3 characters").max(20, "The username must be maximum 20 characters"),
    password: zod_1.z
        .string()
        .min(8)
        .max(64)
        .regex(/[A-Z]/, "password Must contain at least one uppercase letter")
        .regex(/[a-z]/, "password Must contain at least one lowercase letter")
        .regex(/[0-9]/, "password Must contain at least one number")
        .regex(/[^a-zA-Z0-9]/, "password Must contain at least one special character")
});
router.post("/signup", async (req, res) => {
    const isValidBody = signupSchema.safeParse(req.body);
    if (isValidBody.success) {
        const { username, password } = req.body;
        const isUserExists = await (0, utils_1.getUser)(username);
        if (isUserExists) {
            //should add status codes later
            res.status(401).json({ error: "username already exists" });
            return;
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 4);
        await model_1.user.insertOne({
            username,
            password: hashedPassword
        });
        res.status(200).json({ msg: "account created succesfully" });
    }
    else {
        res.status(401).json({ error: isValidBody.error.issues[0].message });
    }
});
router.post("/signin", async (req, res) => {
    const isValidBody = signupSchema.safeParse(req.body);
    if (isValidBody.success) {
        const { username, password } = req.body;
        const user = await (0, utils_1.getUser)(username);
        if (!user) {
            res.status(401).json({ error: "username does not exists" });
            return;
        }
        const hashedPassword = user.password || "";
        const isPasswordMatch = await bcrypt_1.default.compare(password, hashedPassword);
        if (!isPasswordMatch) {
            res.status(401).json({ error: "Password did not match" });
            return;
        }
        const token = (0, utils_1.generateToken)(username);
        res.status(200).json({ msg: "logged succesfully", token, roomid: user.roomid });
    }
});
exports.default = router;
