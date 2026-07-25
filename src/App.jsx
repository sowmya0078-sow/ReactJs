import { useState,useEffect } from 'react'
import hero from "./assets/hero.png";
import './App.css'
import Search from "./components/search.jsx";

function Card(props)
{
  const[hasLiked,setHasLiked]=useState(false);
  const[count,setCount]=useState(0);
  useEffect(()=>

    {
      console.log('yes liked');
    },[count]
  );
  
  return (
    
    <div>
    <div>{count}</div>
  <h2 style={{backgroundColor:'#31363f'

  }}>{props.t},{props.rating}</h2>
  <button onClick={()=>{setHasLiked(!hasLiked);setCount(count + 1);}}>
    {hasLiked?"❤️":"🤍"}
  </button>
</div>
)
}
function App()
{
  const[search,setSearch]=useState('');
  return (
    <main>
      
  <div>
  <div className="pattern">
    <div className="wrapper">
      <header>
        <img src={hero} alt=""/>
        <h1>Find the <span className="text-gradient">movies</span> which you will enjoy with out any hassle</h1>
      </header>
      <Search search={search} setSearch={setSearch}/>
      <div style={{color:'white'}}>{search}</div>
    </div>

  </div>

  {/* <Card  rating={5} t="sam"/><h1>1</h1>
  <Card t="ram"/><h1>2</h1> */}
  
  </div>

  </main>
)
}
export default App
