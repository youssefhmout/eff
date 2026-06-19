

const Resultats=({list})=>{
    
    return (
        <div>
            
            <ol>
            {list.map((l)=>(
                <li>{l.name} : {l.type}
                </li>
            ))}
            </ol>
        </div>
    )
}
export default Resultats ;