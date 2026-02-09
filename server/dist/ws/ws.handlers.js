"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.joinRoom = joinRoom;
exports.createRoom = createRoom;
exports.sendMessage = sendMessage;
const model_1 = require("../models/model");
const rooms = new Map();
async function joinRoom(ws, intention) {
    if (rooms.get(intention.id)) {
        rooms.get(intention.id)?.users.push({
            socket: ws,
            username: intention.username,
            addedTime: new Date()
        });
        const data = await model_1.room.findOne({ code: intention.id });
        if (!data) {
            throw new Error("Room not found");
        }
        const { users } = data;
        users.push({
            username: intention.username,
            joinedAt: Date.now()
        });
        await model_1.room.updateOne({ code: intention.id }, { users: users });
        await model_1.user.updateOne({ username: intention.username }, { roomid: intention.id });
        ws.send(JSON.stringify({ type: "ROOM", msg: "Succesfully joined the room", code: intention.id }));
    }
    else {
        ws.send(JSON.stringify({ type: "ERROR", error: "Invalid room id" }));
    }
}
async function createRoom(ws) {
    try {
        const code = generateCode();
        rooms.set(code, {
            users: [],
            messages: []
        });
        await model_1.room.insertOne({ code, messages: [], users: [] });
        ws.send(JSON.stringify({ code, type: "CREATE" }));
    }
    catch {
        ws.send(JSON.stringify({ type: "ERROR", error: "Something went wrong try again" }));
    }
}
async function sendMessage(ws, intention) {
    if (rooms.get(intention.id)) {
        rooms.get(intention.id)?.messages.push({
            username: intention.username,
            message: intention.message
        });
        rooms.get(intention.id)?.users.map((i) => {
            i.socket.send(JSON.stringify({
                username: intention.username,
                message: intention.message,
                type: "MESSAGE"
            }));
        });
        const data = await model_1.room.findOne({ code: intention.id });
        if (!data) {
            throw new Error("Invalid room");
        }
        const { messages } = data;
        messages.push({
            message: intention.message,
            username: intention.username,
            sendedAt: Date.now()
        });
        await model_1.room.updateOne({ code: intention.id }, { messages });
    }
    else {
        ws.send(JSON.stringify({ type: "ERROR", error: "Invalid room id" }));
    }
}
function generateCode(length = 4) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let code = "";
    while (code === "" || rooms.get(code)) {
        for (let i = 0; i < length; i++) {
            const index = Math.floor(Math.random() * chars.length);
            code += chars[index];
        }
    }
    return code;
}
