import { createSlice } from "@reduxjs/toolkit";


export const  hotelslice= createSlice({
    name : 'hotel' , 
    initialState : {
        data : [
            {
                code : 1 ,
                NombreLists : 2 ,
                Surface : 50 ,
                Etage :  'etage 1' ,
                Description :  ' chambre pour deux presonne '
            }
        ] ,
        rechercherb: {
            etage : '' , 
            Description :''
        }

    },
    
    reducers : {
        addhotel : (state , action )=>{
            state.data.push(action.payload)
        }, 
        modifierhotel : (state ,  action)=>{
            const newhotel = action.payload ;
            const hotel =   state.data.find((h)=>h.code ==newhotel.code)
            hotel=newhotel ;
        },
        supprimerhotel : (state , action)=>{
            state.data = state.data.filter((h)=>h.code !=action.payload)
        } ,
        rechercherbyinput : (state , action)=>{
            state.rechercherb=action.payload ;
        }

    }
})

export const {addhotel ,  modifierhotel ,  supprimerhotel , rechercherbyinput} =hotelslice.actions ;
export  default  hotelslice.reducer ;