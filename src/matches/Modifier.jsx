import React from 'react'
import { useSelector  , useDispatch } from 'react-redux'
import { useState } from 'react'
import { modifiermatch } from '../app/matchesslice' ;
import { useParams  , Link  , useNavigate } from 'react-router-dom';

export default function Modifier() {
    const  { id } =useParams() ;
    const  match = useSelector((state)=>state.matches.matches).find((m)=>m.id == id)
        const  equipes=useSelector((state)=>state.matches.equipes)
        const dispatch =useDispatch() ;
        const  navigate =useNavigate() ;
        const [equipe1, seteq1]=useState(match.equipe1) ;
        const [equipe2 , seteq2]=useState(match.equipe2) ;
        const [score , setscore]=useState(match.score) ;
        const [date_match ,  setdate]=useState(match.date_match) ;
        const  handlesubmit = (e)=>{
            e.preventDefault() ;
            dispatch(modifiermatch({id , equipe1 , equipe2 , score , date_match})) ;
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
              equipe 1 :  <select  value={equipe1}  onChange={(e)=>seteq1(e.target.value)} >
                                <option>-----------------</option>
                                {equipes.map((e)=>(
                                    <option  value={e}>{e}</option>
                                ))}

                            </select>
                      <br /> <br />
                equipe 2 :  <select value={equipe2}    onChange={(e)=>seteq2(e.target.value)} >
                                <option>-----------------</option>
                                {equipes.map((e)=>(
                                    <option  value={e}>{e}</option>
                                ))}

                            </select>
                      <br /> <br />

                score :  <input type="text" value={score}   onChange={(e)=>setscore(e.target.value)}/> <br /> <br />
                date match :  <input type="date"  value={date_match}   onChange={(e)=>setdate(e.target.value)}/> <br /> <br />

                <input type="submit"  value="modifier" />
            </fieldset>
        </form>
    </div>
  )
}

