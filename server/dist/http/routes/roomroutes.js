"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const utils_1 = require("../utils/utils");
const router = express_1.default.Router();
router.get("/:id/messages", (req, res) => {
    try {
        const { id } = req.params;
        const messages = (0, utils_1.getMessages)(id);
        if (!messages) {
            throw new Error("room not found");
        }
        res.status(200).json({ messages });
    }
    catch {
        res.status(401).json({ error: "Roomid not found" });
    }
});
exports.default = router;
