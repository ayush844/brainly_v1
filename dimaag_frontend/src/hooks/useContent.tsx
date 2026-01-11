import axios from "axios";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";

const useContent = () => {

    const [contents, setContents] = useState([]);

    function refresh(){
        axios.get(`${BACKEND_URL}/api/v1/content`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("brainly_token")}`
            }
        }).then((res) => {
            console.log(res);
            setContents(res.data.contents);
        }).catch((err) => {
            console.log(err);
        })
    }

    useEffect(() => {
        
        refresh();

        let interval = setInterval(() => {
            refresh();
        }, 10*1000);

        return () => {
            clearInterval(interval);
        }
    }, [])

  return {contents, refresh};
}

export default useContent