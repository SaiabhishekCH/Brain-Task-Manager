import { ReactElement } from "react"

interface SidebarI{
    icon : ReactElement;
    text : string;
}

export function SideBarItems(props : SidebarI){
    return(
        <div className="flex items-center p-2 pt-4 gap-4 pl-6 text-gray-700 hover:bg-gray-200 cursor-pointer transition-all duration-150">
            {props.icon} {props.text}
        </div>
    )
}