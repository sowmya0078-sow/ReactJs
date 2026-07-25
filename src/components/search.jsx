import { useState } from 'react'
import searchim from "../assets/search.svg";

function Search({search,setSearch})
{
    return (<div style={{backgroundColor:'#8d9dbe'}}>
        <img src={searchim}/>
        <input type="text" placeholder="search for movies"
        onChange={(e)=>setSearch(e.target.value)}
        value={search}/></div>)
}

export default Search;