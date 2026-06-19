import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    data :[]
}

export  const  listslice =createSlice({
    name :'list' ,
    initialState ,
    reducers : {
        addtolist : (state , action)=>{
            state.data.push(action.payload)
        } ,
        deletefromlist: (state ,  action)=>{
            state.data = state.data.filter((l)=>l.id !=action.payload)
        }
    }
})

export const {addtolist , deletefromlist} =listslice.actions ;
export default listslice.reducer ; 
