import React from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { supprimermatch } from '../app/matchesslice';

export default function Matches() {
    const  matches = useSelector((state)=>state.matches.matches)
    const dispatch = useDispatch() ;
  return (
    <div>
        <br /><br />
        <Link to='/ajouter' >ajouter un match</Link>
        <br /> <hr />
        <table border={1}>
            <tr>
                <td>equipe 1</td>
                <td>score</td>
                <td>equipe 2</td>
                <td>date match</td>
                <td>actions</td>
            </tr>
            {matches.map((m)=>(
                <tr>
                    <td>{m.equipe1}</td>
                    <td>{m.score}</td>
                    <td>{m.equipe2}</td>
                    <td>{m.date_match}</td>
                    <td><Link to={"modifier/"+m.id} >modifier</Link>
                    <button onClick={()=>dispatch(supprimermatch(m.id))}>supprimer</button>
                    </td>
                </tr>
            ))}

        </table>
    </div>
  )
}
