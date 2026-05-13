import React, {useState, useEffect} from "react";
import axios from "axios";

export default function Connection(){

    const [apical, setApical] = useState(null);

    useEffect(() => {
        const client = axios.create({
           baseURL:" https://api.ipify.org"});

        async function getData() {
           const response = await client.get();
           setApical(response.data);
        }
        getData();
    }, []);

    console.log(apical)

    const ipadd = apical

    return (<><h1>Who are you ...</h1><div className="firstIP">Your ip is: {ipadd}</div></>)

}
