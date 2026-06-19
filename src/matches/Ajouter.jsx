import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch  , useSelector} from 'react-redux'
import { addmatche } from '../app/matchesslice'
import { useNavigate } from 'react-router-dom'

export default function Ajouter() {
    const  equipes=useSelector((state)=>state.matches.equipes)
    const dispatch =useDispatch() ;
    const  navigate =useNavigate() ;
    const [id , setid]=useState('') ;
    const [equipe1, seteq1]=useState('') ;
    const [equipe2 , seteq2]=useState('') ;
    const [score , setscore]=useState('') ;
    const [date_match ,  setdate]=useState('') ;

    const  handlesubmit = (e)=>{
        e.preventDefault() ;
        dispatch(addmatche({id , equipe1 , equipe2 , score , date_match})) ;
        navigate('/') ;


    }
  return (
    <div>
        <br /><br />
        <Link to='/'  >return</Link>
        <br /> 
        <hr /> 
        <form onSubmit={handlesubmit}>
            <fieldset>
                id :  <input type="number"   onChange={(e)=>setid(e.target.value)} />  <br /> <br />
                equipe 1 :  <select    onChange={(e)=>seteq1(e.target.value)} >
                                <option>-----------------</option>
                                {equipes.map((e)=>(
                                    <option  value={e}>{e}</option>
                                ))}

                            </select>
                      <br /> <br />
                equipe 2 :  <select    onChange={(e)=>seteq2(e.target.value)} >
                                <option>-----------------</option>
                                {equipes.map((e)=>(
                                    <option  value={e}>{e}</option>
                                ))}

                            </select>
                      <br /> <br />

                score :  <input type="text"    onChange={(e)=>setscore(e.target.value)}/> <br /> <br />
                date match :  <input type="date"    onChange={(e)=>setdate(e.target.value)}/> <br /> <br />

                <input type="submit"  value="Ajouter" />
            </fieldset>
        </form>
    </div>
  )
}
