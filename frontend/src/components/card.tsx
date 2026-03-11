import axios from "axios";
import { ShareIcon } from "./icons/shareIcon";
import { TrashIcon } from "./icons/trashIcon";
import { Button } from "./button";

interface CardI {
    type : "Twitter" | "Youtube";
    link : string;
    title : string;
    delete? : HTMLDivElement;
    onClick : () => void;
    _id : string;
}

async function deleteFunc(_id : string){
    await axios.delete(`http://localhost:5000/api/content/${_id}`,{
        headers : {
            "Authorization" : localStorage.getItem("token")
        }
    });
    console.log("Deleted");
    console.log("The _id is: " , _id);
}

export function CardComp(props : CardI){
    return(
        <div className="border border-slate-400 shadow-md max-w-72 max-h-[600px] p-2 rounded-md bg-white m-2 ">
            <div className=" flex justify-between ">
                <div className="flex p-2 pb-4 gap-4 justify-center items-center font-bold underline">
                    <ShareIcon size={"md"}/>
                    {props.title}
                </div>
                <div className="flex p-2 gap-2 items-center justify-center">
                    <Button startIcon={<TrashIcon/>} onClick={()=>deleteFunc(props._id)} variant="secondary" size="sm"/>
                </div>
            </div>
            <div className="p-2 max-h-[500px]  flex-1 overflow-auto">
                {props.type === "Youtube" && <iframe className={"w-full rounded-md mt-4"}width="560" height="315" 
                    src={props.link.replace("watch" , "embed").replace("?v=" , "/")} 
                    title="YouTube video player" frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerPolicy="strict-origin-when-cross-origin" allowFullScreen>
                </iframe>}
                {props.type === "Twitter" && <blockquote className={"twitter-tweet"}>
                    <a href={props.link.replace("x.com" , "twitter.com")}></a> 
                </blockquote>}
            </div>
        </div>
    )
}