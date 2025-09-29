import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div>
        <h1>
            HOME PAGE
        </h1>
        <Link to={'/login'}>CLICK FOR LOGIN</Link>
        <Link to={'/register'}>CLICK FOR REGISTARTION</Link>
    </div>
  )
}

export default Home