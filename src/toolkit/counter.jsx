import React from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { increment , decrement , incrementByamount } from '../app/countersilce'
import { addtolist , deletefromlist } from '../app/listslice'

import { useState } from 'react'

export default function Counter() {
    const  count = useSelector((state)=>state.counter.value)
    const  list = useSelector((state)=>state.list.data)
    const   dispatch= useDispatch() 
    const [amount , setamount]=useState(0)
    const [id , setid]=useState('')
    const [nom , setnom]=useState('')
    const [prenom , setprenom]=useState('')

    const  add = (e)=>{
        e.preventDefault() ;
        dispatch(incrementByamount(parseInt(amount))) ;
        setamount('')
    }
    const formadd = (e)=>{
        e.preventDefault() ;
        dispatch(addtolist({id , nom  , prenom}))
        setid('')
        setnom('')
        setprenom('')
    }
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>dispatch(increment())}>+</button>
      <button onClick={()=>dispatch(decrement())}>-</button>
      <form onSubmit={add}>
        <fieldset>
        <input type="number" value={amount}  onChange={(e)=>setamount(e.target.value)} /> <br />
        <button type='submit'> add</button>
        </fieldset>
      </form>
      <hr/>
    <form  onSubmit={formadd}>
        id :  <input type='text'  value={id} onChange={(e)=>setid(e.target.value)}/> <br/>
        nom :  <input type='text' value={nom} onChange={(e)=>setnom(e.target.value)}/> <br/>
        prenom :  <input type='text' value={prenom}  onChange={(e)=>setprenom(e.target.value)}/> <br/>


        <button type='submit'>add user</button>
    </form>
    <hr/>
    <table border={1}>
        <tr>
            <th>id</th>
            <th>nom</th>
            <th>prenom</th>
            <th>supprimer</th>
        </tr>
        {list.map((l)=>(
            <tr>
                <td> {l.id}</td>
                <td> {l.nom}</td>
                <td> {l.prenom}</td>
                <td> <a href="#" onClick={()=>dispatch(deletefromlist(l.id))}>supprimer</a></td>
            </tr>
        ))}
    </table>
    </div>
  )
}
