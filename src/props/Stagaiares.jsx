import React from "react";
import Stagaiare from "../Stagaiare";


const Stagaiares = ()=>{
    const  list=[
        {name :'youssef' ,  age:24},
        {name :'jamal' ,  age:25},
        {name :'mohamed' ,  age:20},
        {name :'miloud' ,  age:60},
    ]

    return (
        <div>
            <table border={1}  style={{color:'red'}}>
                <tr>
                <th>name</th>
                <th>age</th>                   
                </tr>
            {list.map((s)=>(
                <Stagaiare name={s.name}  age={s.age}>
                    hello
                </Stagaiare > 
            ))}
            </table>

        </div>
    )
}

export default Stagaiares ;