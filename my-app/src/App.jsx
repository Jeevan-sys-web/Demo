import { useState } from 'react'
import { Axioso } from 'axios';
import './App.css'

function App() {
  const [image,setImage]=useState(null);
  async function getData() {
    try{
      const response= await fetch("https://api.thecatapi.com/v1/images/search",{
        method:"GET"
      })
    const data=await response.json();
    setImage(data[0].url)
    console.log("API DATA: ",data[0])
    }
    
    catch(error)
    {
      console.log("Error in get API: ",error)
    }
  }
  async function postSomethingwithAxios(){
        const response = await postSomethingwithAxios.past()
  }

  return (
    <>
      <h1>REST - API DEMO</h1>
      <img src={image} alt=''/>
        <button onClick={getData}>call</button>
    </>
  )
}

export default App