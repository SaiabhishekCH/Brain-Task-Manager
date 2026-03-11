interface InputI{
    placeHolder : string;
    onChange : () => void;
    reference : any;
}

export function Input(props : InputI){

    return(
        <div>
            <input ref ={props.reference}className={"p-2 rounded-md border border-slate-400"}placeholder={props.placeHolder} onChange= {props.onChange}/>
        </div>
    )
}