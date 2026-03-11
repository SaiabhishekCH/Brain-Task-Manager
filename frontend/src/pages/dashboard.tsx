import { useState } from 'react';
import '../App.css'
import { Button } from "../components/button";
import { CardComp } from '../components/card';
import { CreateContent } from '../components/createContent';
import { PlusIcon } from '../components/icons/plusIcon';
import { ShareIcon } from '../components/icons/shareIcon';
import '../index.css';
import { Sidebar } from '../components/sidebar';
import { UseContent } from '../Hookes/ContentHook';


export function Dashboard() {

  const [ showUi , setShowUi ] = useState(false);
  const contents = UseContent() || [];
  return(
    <div>
      <Sidebar/>
    <div className='ml-72 p-2 bg-gray-300'>
      <CreateContent showUi={showUi} onClose ={()=>{setShowUi(false)}}/>
      <div className='flex gap-2 justify-end p-2 '>
        <Button startIcon={<PlusIcon/>} variant ="primary" size="lg" text="Add Content" onClick={()=>{setShowUi(true)}}></Button>
        <Button startIcon={<ShareIcon size = "md"/>}variant = "secondary" size ="lg" text= "Share" onClick={()=>{console.log("button Clicked")}}></Button>
      </div>

      <div className='flex gap-2'>
        {contents.map(({type , link , title ,_id})=><CardComp title={title} link={link} type={type} _id={_id} onClick={()=>{console.log("Deleted successfully")}}/>)}
      </div>
    </div>
    </div>
  )
}