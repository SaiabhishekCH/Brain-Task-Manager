import { Notes } from "./icons/notesIcon";
import { Twitter } from "./icons/twitterIcon";
import { Youtube } from "./icons/youtubeIcon";
import { SideBarItems } from "./sidebaritem";
export function Sidebar(){
    return(
        <div className=" left-0 top-0 fixed w-72 border border-slate-400 h-screen  bg-white">
            <h1 className="text-2xl pl-2 pt-2 font-bold pb-4 flex flex-row items-center gap-2">{<Notes/>}MemoNotes</h1>
            <SideBarItems icon={<Twitter/>} text={"Tweets"}/>
            <SideBarItems icon={<Youtube/>} text={"Youtube"}/>
        </div>
    )
}