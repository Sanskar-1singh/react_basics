
import './App.css'
import { useState } from 'react';
function App() {
 let [counter,setCounter]=useState(1);
let addvalue=()=>{
  if(counter>=20){
    return;
  }
   counter+=1;
   setCounter(counter)
   console.log(counter)
}

let removevalue=()=>{
  if(counter<=0){
    return;
  }
  counter-=1;
  setCounter(counter);
}
  return (
    <>
    <h1>chai aur react</h1>
    <h2>counter value:{counter}</h2>
    <br />
    <br />
    <button onClick={addvalue}>Add value</button>
    <br />
    <br />
    <button onClick={removevalue}>remove value</button>
    </>
  )
}

export default App
