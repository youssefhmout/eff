import React, { use } from "react";
import { useState } from "react";
import Resultats from "./resulats";
import Search from "./search";
import list from "../List";


const  Home =()=>{
    const [search , setsearch]=useState('');
    const [result ,  setresult]=useState([]) ;


    const listbysearch=(value)=>{
        setsearch(value) ;
        const lists=list.filter((l)=>l.type==value) 
        setresult(lists)
    }
    return (
        <div>
            welcome  to my list
            <Search   listbysearch={listbysearch} />
            <Resultats    list={result}/>
        </div>
    )}
export default Home ;


