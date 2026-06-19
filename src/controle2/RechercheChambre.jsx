import React from 'react'
import { useState  } from 'react'
import { rechercherbyinput } from '../app/hotelslice'
import { useSelector , useDispatch } from 'react-redux'


export default function RechercheChambre() {
    const dispatch =useDispatch()

    const [etage , setetage]=useState('')
    const [Description , setDescription]=useState('')

    const Rechercher =()=>{
        dispatch(rechercherbyinput({etage : etage , Description : Description}))
      }
  return (
    <div>
      <fieldset>
        search by etage :
        <select name="" id="" onChange={(e)=>setetage(e.target.value)}>
            <option value="1">etage 1</option>
            <option value="2">etage 2</option>
            <option value="3">etage 3</option>
        </select> <br />
        search  by   decription  : 
        <input type="text"  onChange={(e)=>setDescription(e.target.value)}/> <br />
        <button onClick={()=>Rechercher()}>rechercher</button>
      </fieldset>
    </div>
  )
}
