import {  useEffect, useState } from "react";
import Cookies from "js-cookie";
import Button from "../Button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { update } from "../../state/socketslice";

function Home(){
  const [socket,updateSocket] = useState<WebSocket|null>(null);
  const [roomid ,updateroomid] = useState("");
  const dispatch = useDispatch();
  const [message,updateMessage] = useState("");
  const navigate = useNavigate();
  
  if (!Cookies.get("token")){
    navigate("/login");
  }
  useEffect(() => {
      const ws = new WebSocket(`ws://localhost:3000?token=${Cookies.get("token")}`);
      ws.onmessage = (msg) =>{
        const data = JSON.parse(msg.data);
          updateMessage(data.code);       
      }
      updateSocket(ws);
     dispatch(update({room:"",ws}))
  },[]);

 
  const onRoomId = (e:any)=>{
    updateroomid(e.target.value);
  }

  const onJoinRoom =  ()=>{
    const data = {
      type:"JOIN",
      id:roomid,
      username:Cookies.get("username")
    };
    const jsonData = JSON.stringify(data);
    dispatch(update({room:roomid,socket}));
    socket?.send(jsonData);
    navigate("/room");
  }

  const onCreateRoom =  ()=>{
    const data = {
      type:"CREATE",
    };
    const jsonData = JSON.stringify(data);
    socket?.send(jsonData);
  }
      


    return (
         <div className='bg-black h-screen flex justify-center items-center text-white'>
        <div className=' h-[50%] w-[30%]'>
        <h1 className='text-3xl font-bold text-red-400 text-center mb-4'>EchoRoom🗣️ </h1>
       <form>
          <div className="mb-6">
              <input type="text" value={roomid} onChange={onRoomId} id="roomid" className="bg-neutral-secondary-medium border  border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter Room ID (5 characters)" required />
          </div> 
            <Button click={onJoinRoom} type="Join Room" />
            <Button click={onCreateRoom} type="Create Room" />
            <h1>{message}</h1>
        </form>
      </div>
    </div>
)
}

export default Home;