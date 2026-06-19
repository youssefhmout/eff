import { createSlice } from "@reduxjs/toolkit";

const  initialState = {
    matches : [
        {
            id : 1 ,
            equipe1 : 'Maroc' ,
            equipe2 : 'Brésil' ,
            date_match : '2025-06-06' ,
            score  : "1:1"
        }
    ],
    equipes : [
        "Maroc",
        "France",
        "Argentine",
        "Brésil",
        "Allemagne",
        "Espagne",
        "Portugal",
        "Angleterre",
        "Belgique",
        "Pays-Bas",
        "Croatie",
        "Sénégal",
        "Tunisie",
        "Japon",
        "Corée du Sud",
        "Mexique",
        "États-Unis",
        "Canada",
        "Australie",
        "Pologne"
    ]

}
export  const matcheslice = createSlice({
    name  :'matches' ,
    initialState , 
    reducers : {
        addmatche  : (state , action)=>{
            state.matches.push(action.payload)
        },
        modifiermatch : (state ,  action)=>{
            state.matches = state.matches.map((m)=>{
                if (action.payload.id === m.id) {
                    return action.payload }
                else return m
            })
        } ,
        supprimermatch : (state , action)=>{
            state.matches=state.matches.filter((m)=>m.id !=action.payload)
        }
    }
})

export const {addmatche , modifiermatch , supprimermatch}= matcheslice.actions ; 
export default matcheslice.reducer ;