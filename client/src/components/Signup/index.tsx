import {  useState } from "react";
import Button from "../Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Signup(){
    const [formState,updateFormState] = useState({username:"",password:""});
    const [showSubmitError,updateError] = useState({error:false,errorMsg:""});
    const navigate = useNavigate();

    function updateUsername(e:any){
        updateFormState(prev=>({username:e.target.value,password:prev.password}));
    }
    function updatePassword(e:any){
        updateFormState(prev=>({username:prev.username,password:e.target.value}));
    }

    async function onSignup(){
        try{
            const response = await axios.post("http://localhost:3000/api/v1/signup",{
                username:formState.username,
                password:formState.password,
            },{
                headers:{
                    "Content-Type":"application/json"
                }
            });
            navigate("/login");    
        }
        catch(e:any){
            updateError({error:true,errorMsg:e.response.data.error});
        }
    }

    return (
    <div className='bg-black h-screen flex justify-center items-center text-white'>
        <div className=' h-[50%] w-[30%]'>
            <h1 className='text-3xl font-bold text-red-400 text-center mb-4'>EchoRoom🗣️ </h1>
            <h1 className='text-3xl font-bold text-red-400 text-left mb-4'>Signup :</h1>
            <form>
                <div className="mb-6">
                    <input type="text" onChange={updateUsername} id="username" value={formState.username} className="bg-neutral-secondary-medium border  border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter username" required />
                </div> 
                <div className="mb-6">
                    <input type="password" value={formState.password} onChange={updatePassword}  id="password" className="bg-neutral-secondary-medium border   border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Enter Password (min 6 characters)" required />
                </div> 
                <Button type="Signup" click={onSignup}/>
                 {showSubmitError.error && <p className="text-red-600">*{showSubmitError.errorMsg}</p>}
                </form>
        </div>
    </div>
    )
}

export default Signup;