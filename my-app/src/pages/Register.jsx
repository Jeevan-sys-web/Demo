import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const[number,setNumber] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault()
      console.log(name)
      const namedata = JSON.stringify(name)
      localStorage.setItem("Name",namedata)

      console.log(email)
      const emaildata = JSON.stringify(email)
      localStorage.setItem("Email",emaildata)

      console.log(password)
      const passdata = JSON.stringify(password)
      localStorage.setItem("Password",passdata)

      console.log(number)
      const numdata = JSON.stringify(number)
      localStorage.setItem("Number",numdata)
    }
  return (
    <div>
        <h1>Register</h1>
        <form onSubmit={(e)=>handleSubmit(e)}>
        <Link to={'/login'}>Login</Link>
        <br/>
        <label htmlFor='na'>Enter Your Name : </label>
        <input type='text' id="na" value={name} onChange={(e)=>setName(e.target.value)}/>
        <br/>
        <label htmlFor='em'>Enter Your Email : </label>
        <input type='email' id="em" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <br/>
        <label htmlFor='pass'>Enter Your Password : </label>
        <input type='password' id="pass" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <br/>
        <label htmlFor='cont'>Enter Your Contact Number : </label>
        <input type='number' id="cont" value={number} onChange={(e)=>setNumber(e.target.value)}/>
        <br/>
        <button type='submit'>REGISTER</button>
        </form>
    </div>
  )
}

export default Register