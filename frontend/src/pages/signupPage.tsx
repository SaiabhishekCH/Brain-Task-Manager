import { useRef } from "react";
import { Button } from "../components/button";
import { Input } from "../components/input";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function SignUp(){
    const navigate = useNavigate();
    const passwordRef = useRef<HTMLInputElement>(null);
    const usernameRef = useRef<HTMLInputElement>(null);

    async function signup(){

        const response = await axios.post("http://localhost:5000/api/signup", {
            username : usernameRef.current?.value,
            password : passwordRef.current?.value
        })

        navigate('/signin');

    }
    return(
        <div className="h-screen w-screen bg-white flex justify-center items-center m-0 " >
            <div className="h-72 w-96 border border-slate-600 flex justify-center items-center flex-col gap-4 rounded-md bg-slate-200">
            <Input placeHolder="Username" reference={usernameRef}/>
            <Input placeHolder="Password" reference={passwordRef}/>
            <Button variant="primary" size="lg" text="SignUp" onClick={signup}/>
            </div>
        </div>
    )
}