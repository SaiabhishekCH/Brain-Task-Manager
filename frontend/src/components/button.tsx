interface ButtonI {
    variant : "primary" | "secondary";
    size : "sm" | "md" | "lg";
    text? : string;
    startIcon?:any;
    endIcon?:any;
    onClick :()=>void;
}

export function Button(props : ButtonI){

    const variants = props.variant == "primary"?"bg-purple-500 text-white text-md":"bg-purple-300 text-purple-500 ";
    const size1 = props.size === "sm"?"px-3 py-1": props.size === "md"? "px-4 py-2" : "px-16 py-3";
    return(
        <button className={`flex justify-center items-center gap-1 ${variants} ${size1} rounded-md`} onClick={props.onClick}>{props.startIcon&&props.startIcon} {props.text} {props.endIcon&&props.endIcon} </button>
    )
}

<Button variant = "primary" size = "lg" text={"asd"} onClick={()=>{}}/>