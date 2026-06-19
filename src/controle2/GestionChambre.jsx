import React, { use } from 'react'
import { useState } from 'react'
import { useDispatch ,  useSelector } from 'react-redux';
import { addhotel ,  modifierhotel , supprimerhotel } from '../app/hotelslice';

export default function GestionChambre() {
  const [code , setcode]=useState('') ;
  const [NombreLists , setnombre] =useState('') ;
  const [Surface , setsurface]= useState('') ;
  const [Etage , setetage ]= useState('') ;
  const [Description , setduscription] = useState('') ;


  const dispatch =useDispatch()

  const ajouterhotel =()=>{
    dispatch(addhotel({code , NombreLists , Surface ,  Etage , Description}))
    setcode('') ;
    setnombre('')
    setsurface('')
    setduscription('')
    
  }
  return (
    <div> 
      <form >
        <fieldset>
            <legend>formulaire</legend>
            <div>
              <label htmlFor="">Code : </label>
              <input type="text" value={code} onChange={(e)=>setcode(e.target.value)} /> <br/> <br/>
            </div>
            <div>
              <label htmlFor="">NombreLits : </label>
              <input type='text' value={NombreLists} onChange={(e)=>setnombre(e.target.value)}/> <br/> <br/>
            </div>
            <div>
              <label htmlFor="">Surface :</label>
              <input type='text' value={Surface} onChange={(e)=>setsurface(e.target.value)}/> <br/> <br/>
            </div>
            <div>
              <label htmlFor="">Etage :</label>
              <input type='radio' value={'etage 1'} name='etage' onChange={(e)=>setetage(e.target.value)}/>etage 1 
              <input type='radio' value={'etage 2'} name='etage' onChange={(e)=>setetage(e.target.value)} />etage2  
              <input type='radio'  value={'etage 3'} name='etage' onChange={(e)=>setetage(e.target.value)}/>etage3 <br/> <br/>
            </div>
            <div>
              <label htmlFor="">Description :</label>
              <input type='text' value={Description} onChange={(e)=>setduscription(e.target.value)}/> <br/> <br/>
            </div>
            <button type='button'  onClick={()=>ajouterhotel()}>ajouter</button>
            <button type='button'>modifier</button>
            <input type="reset" value={'Réinitialiser'} />
        </fieldset>
      </form>
    </div>
  )
}
