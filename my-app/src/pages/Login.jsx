import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
  return (
    <div>
        <h1>LOGIN PAGE</h1>
        <Link to={'/dashboard'}>CLICK FOR DASHBOARD</Link>
        <Link to={'/register'}>NOT REGISTERED CLICK HERE</Link>
        <form>
            <label for="email">EMAIL</label>
            <input type="text" id="email" placeholder="email"/>
            <label for="pass">PASS</label>
            <input type="text" id="pass" placeholder="password"/>
            <button type='submit'>SUBMIT</button>
        </form>
    </div>
  )
}

export default Login