import { useState } from "react";


const Search=({listbysearch})=>{
    const [rechercher , setre]=useState('')
    
    return (
        <div>
            <input type="text"  onChange={(e)=>setre(e.target.value)} />
            <button onClick={()=>listbysearch(rechercher)}>search</button>
        </div>
    )
}
export default Search ;