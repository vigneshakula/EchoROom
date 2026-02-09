import { useNavigate } from "react-router-dom";
import { IoCopyOutline } from "react-icons/io5";
import { useSelector } from "react-redux";


import Cookies from "js-cookie";
import MessagesWindow from "../MessagesWindow";
import { useEffect, useState } from "react";

function Room() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<any[]>([]);

  const socket = useSelector((state: any) => state.websocket?.socket);
  const roomid = useSelector((state: any) => state.websocket?.room);

 
  useEffect(() => {
    if (!Cookies.get("token")) {
      navigate("/login");
    }
  }, [navigate]);

 
  useEffect(() => {
    if (!socket) return;

    socket.onmessage = (event: MessageEvent) => {
      try {
        if (!event.data) return;

        const data = JSON.parse(event.data);
        console.log(data);
        setMessages(prev => [
          ...prev,
          {
            username: data.username,
            message: data.message
          }
        ]);
      } catch (err) {
        console.error("Invalid WS message:", event.data);
      }
    };

    return () => {
      socket.onmessage = null;
    };
  }, [socket]);

  return (
    <div className="bg-black h-screen flex flex-col gap-2 text-white items-center">
      <div className="flex mt-10 gap-3">
        <h1 className="text-3xl">Room - {roomid}</h1>
        <div className="self-center cursor-pointer" title="copy">
          <IoCopyOutline size={20} />
        </div>
      </div>

      <MessagesWindow messages={messages} socket={socket} roomid={roomid} />
    </div>
  );
}

export default Room;
