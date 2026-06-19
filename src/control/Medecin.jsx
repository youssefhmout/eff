import React from 'react'

export default function Medecin({tbib}) {
  return (
    <div style={{borderRadius:'10px' , border:'1px black solid'}}>
        <strong>{tbib.nom}</strong>
        <strong>{tbib.adresse}</strong>
        <strong>{tbib.specialite}</strong>
      
    </div>
  )
}
