import { configureStore } from "@reduxjs/toolkit";
import counterSlice  from "./countersilce";
import  listslice from "./listslice";
import  hotelslice  from "./hotelslice";
import matcheslice  from "./matchesslice";


export const  store = configureStore ({
    reducer : {
        counter:counterSlice ,
        list :listslice ,
        hotels : hotelslice  , 
        matches  : matcheslice
    }
})