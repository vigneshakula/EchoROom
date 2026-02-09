"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.room = exports.user = void 0;
const mongoose_1 = require("mongoose");
const MessageSchema = new mongoose_1.Schema({
    message: {
        type: String,
        require: true
    },
    username: {
        type: String,
        require: true
    },
    sendedAt: {
        type: Date,
        default: Date.now()
    }
});
const userSchema = new mongoose_1.Schema({
    username: {
        type: String,
        unique: true,
        require: true,
        trim: true
    },
    password: {
        type: String,
        require: true,
    },
    roomid: {
        type: String,
        default: "None",
    }
}, {
    timestamps: true
});
const roomSchema = new mongoose_1.Schema({
    code: {
        type: String,
        require: true,
        unique: true
    },
    messages: {
        type: [MessageSchema]
    },
    users: {
        type: [{
                username: { type: String, require: true },
                joinedAt: { type: Date, default: Date.now() }
            }]
    }
});
exports.user = (0, mongoose_1.model)("user", userSchema);
exports.room = (0, mongoose_1.model)("room", roomSchema);
