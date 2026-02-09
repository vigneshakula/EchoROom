import { v4 as randomUUID } from "uuid";
import { IoIosSend } from "react-icons/io";
import Cookies from "js-cookie";
import { useState } from "react";
function MessagesWindow(props:any){
    const [msg,updatemsg] = useState("");
    const {messages,socket,roomid} = props;
    const onmsg = (e:any)=>{
        updatemsg(e.target.value);
    }
    const onSend= ()=>{
        console.log(Cookies.get("username"));
        socket.send(JSON.stringify({
            type:"MESSAGE",
            username:Cookies.get("username"),
            message:msg,
            id:roomid
        }));
    }
    return (
        <>
         <div className="mt-5 h-[65%] w-[50%] border-2 border-white flex">
            <div className="flex h-full w-full flex-col overflow-y-auto p-4">
                
                <div className="grow" />
                
                <div className="flex flex-col gap-2">
                

                    {messages.map((i:any) => (
                        <div key={randomUUID()} className="flex justify-end">
                            <div className="max-w-xs rounded-lg bg-gray-400 px-3 py-2 text-sm text-white">
                                {i.message} {i.username}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
        <div className="mt-4 w-[50%] flex justify-between">
            <div className="w-[94%] ">
                <input type="text" id="message" onChange={onmsg} value={msg} className="bg-neutral-secondary-medium border rounded-2xl   border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Send Message" required />
            </div>
            <div className="cursor-pointer self-center" onClick={onSend}>
                <IoIosSend  size={33} />
            </div>
        </div>
        </>

    )
}
export default MessagesWindow;