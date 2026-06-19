import React from 'react'
import { useSelector ,  useDispatch } from 'react-redux';
import { addhotel ,  modifierhotel , supprimerhotel } from '../app/hotelslice';
import RechercheChambre from './RechercheChambre';

export default function ConsultationChambre() {
    const hotels = useSelector((state)=>state.hotels.data)
    const rechercher=useSelector((state)=>state.hotels.rechercherb)
    const filterhotel= hotels.filter((h)=>{
        return h.Etage.includes(rechercher.etage) || h.Description.includes(rechercher.Description)
    })
    const dispatch = useDispatch(); 

  return (
    <div>
    <RechercheChambre />
      <table border={1}>
        <tr>
            <th>Code</th>
            <th>NombreLits</th>
            <th>Surface</th>
            <th>Etage</th>
            <th>Description</th>
            <th>actions</th>
        </tr>
        {filterhotel.map((h)=>(
            <tr>
                <th>{h.code}</th>
                <th>{h.NombreLists}</th>
                <th>{h.Surface}</th>
                <th>{h.Etage}</th>
                <th>{h.Description}</th>
                <th><a href="#" onClick={()=>dispatch(supprimerhotel(h.code))}>supprimer</a> <a href="#" >modifier</a></th>
            </tr>
        ))}
      </table>
    </div>
  )
}
