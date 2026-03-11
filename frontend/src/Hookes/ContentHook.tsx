import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
export function UseContent(){
    const [contents , setContents ] = useState<any[]>([]);

    useEffect(()=>{
        async function fetchData(){
            const response = await axios.get('http://localhost:5000/api/content',
            {
                headers:{
                    "Authorization" : localStorage.getItem("token")
                }
            }
        )
        const foundContent = response.data?.foundContent;
            setContents(foundContent);
    }
    fetchData();
    },[contents])

    return contents;
}