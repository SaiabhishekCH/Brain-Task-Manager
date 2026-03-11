import { useRef, useState } from "react";
import { Button } from "./button"
import { Cross } from "./icons/crossIcon"
import { Input } from "./input"
import axios from "axios";

interface CreateContentI{
    showUi : boolean;
    onClose : any;
}

export function CreateContent({showUi , onClose} : CreateContentI){
    const linkRef = useRef<HTMLInputElement>(null);
    const titleRef = useRef<HTMLInputElement>(null);
    const [type , setType] = useState<"Youtube"|"Twitter">("Youtube");
    async function addContent(){
        axios.post('http://localhost:5000/api/content',
            {
                link : linkRef.current?.value,
                title : titleRef.current?.value,
                type : type
            },
            {
                headers:{
                    "Authorization" : localStorage.getItem("token")
                }
            }
        )
    }

    return(
        <div>
            {showUi && <div className="fixed inset-0 min-h-screen min-w-screen bg-opacity-50 bg-slate-400 flex justify-center items-center">
                    <div className="opacity-100  bg-white  rounded-md justify-center items-center">
                        <div className="flex justify-end w-full p-2 cursor-pointer" onClick={onClose}>
                            <Cross/>
                        </div>
                        <div className="p-16 flex flex-col gap-8">
                            <Input placeHolder="Title"  reference={titleRef}/>
                            <Input placeHolder="Link" reference={linkRef}/>
                            <Button variant={"primary"} text="Submit" onClick={addContent}/>
                            <Button text = "Youtube" onClick={()=>setType("Youtube")} variant={type === "Youtube"?"primary":"secondary"}/>
                            <Button text = "Twitter" onClick={()=>setType("Twitter")} variant={type === "Twitter"?"primary":"secondary"}/>
                        </div>
                    </div>
                </div>}
        </div>
    )
}
