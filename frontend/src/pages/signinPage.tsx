import { useRef } from "react";
import { Button } from "../components/button";
import { Input } from "../components/input";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function SignIn(){

    const passwordRef = useRef<HTMLInputElement>(null);
    const usernameRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    async function signIn(){
        const response = await axios.post("http://localhost:5000/api/signin", {
            username : usernameRef.current?.value,
            password : passwordRef.current?.value
        })
        const token = response.data.token;

        localStorage.setItem("token" , token);
        navigate('/dashboard');
    }

    return(
        <div className="h-screen w-screen bg-white flex justify-center items-center m-0 " >
            <div className="h-72 w-96 border border-slate-600 flex justify-center items-center flex-col gap-4 rounded-md bg-slate-200">
            <Input reference = {usernameRef} placeHolder="Email" />
            <Input reference = {passwordRef} placeHolder="Password" />
            <Button variant="primary" size="lg" text="SignIn" onClick={signIn}/>
            </div>
        </div>
    )
}