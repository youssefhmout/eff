import React from 'react'
import { useState ,  useEffect } from 'react'
import { medecins } from './data'
import Listbox from './listbox'
import Titre from './titre'
import Medecin from './Medecin'

export default function App() {
    const [filermedecins , setfilter]=useState([])
    const filters = medecins.filter((m) => {
        return m.specialite.includes(filermedecins);
    });
  return (
    <div>
      <Titre />
      <Listbox setfilter={setfilter}/>
      {filters.map((m)=>(
        <Medecin  tbib={m}/>
      ))}
    </div>
  )
}
