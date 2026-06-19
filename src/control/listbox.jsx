import React from 'react'
import {specialites} from './data'

export default function Listbox({setfilter}) {
  return (
    <div>
      <select name="" id="" onChange={(e)=>setfilter(e.target.value)}>
        <option value="">tous</option>
        {specialites.map((s)=>(
            <option value={s}>{s}</option>
        ))}
      </select>
    </div>
  )
}
