import React from "react";
import { useState , useEffect } from "react";
import Home  from  './state/home'

// class App extends React.Component {
//   constructor(){
//     super()
//     this.state={message : 'inscrice dans notre site' ,  btn : 'inscrire'}
//   }
//   incription(){
//     this.setState({message :  'merci' , btn :  'se conncter'})
//   }
//   render (){
//     return (
//       <div>
//         {this.state.message} <br/>
//         <button onClick={()=>this.incription()}>{this.state.btn}</button>
//       </div>
//     )
//   }
// }

const App = ()=>{
  const [products , setproducts]=useState([])
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products').then(res=>res.json()).then(data => setproducts(data))

  }, [])

  return(
    <div>
      <table border={2}>
        <tr>
          <th>title</th>
          <th>price</th>
          <th>category</th>
        </tr>
        {products.map((p)=>(
          <tr>
            <td>{p.title}</td>
            <td>{p.price}</td>
            <td>{p.category}</td>
          </tr>
        ))}
      </table>
    </div>
  )


}



export default App ;