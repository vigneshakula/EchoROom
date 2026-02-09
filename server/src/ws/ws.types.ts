import WebSocket from "ws";
type UsersInRoom = {
    socket:WebSocket,
    username:string,
    addedTime:Date,
}
type Messages = {
    username:string,
    message:string
}
export interface Room{
    users:UsersInRoom[],
    messages:Messages[]
}

export type Intention ={
    username:string,
    id:string,
    type:string,
    message:string
}

