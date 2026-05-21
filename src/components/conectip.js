import React, {useState, useEffect} from "react";
import axios from "axios";

const client = axios.create({
   baseURL:" https://api.ipify.org"});

export default function Connection(){

        const [apical, setApical] = useState(null);
       useEffect(() => {
           async function getData() {
              const response = await client.get();
              setApical(response.data);
           }
           getData();
       }, []);

       console.log(apical)

     //https://geo.ipify.org/api/v2/country,city?apiKey=at_4MA0p9XjkdAbMdLmYHsQEQiJjs2Wb&ipAddress=90.186.137.12 / https://api.ipify.org

     const ipadd = apical

     return (<><h1>Who are you ...</h1><div className="firstIP
     ">Your ip is: {ipadd}</div></>)



}
