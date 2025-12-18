import React from 'react'
// import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <>
      <div className='navpage'> 
        <nav className="navbar nav-bg-dark text-light ">
          <div className="container-fluid">
             <h2>Gadget Galaxy</h2>
          
            <div className='d-flex flex-grow-1'>
              <form className="d-flex flex-grow-1">
                <input className="form-control me-1 " style={{width:"35%"}}  type="search" placeholder="Search" aria-label="Search"/>
                <button className="btn btn-outline-light" type="submit">Search</button>
              </form>
            </div>
            
            <div className='navbar-nav-child '>
            
              <button className="btn btn-outline-light me-2">Dashbord</button>

              <button className="nav-item dropdown nav-text-light me-5">
                <a className="nav-link dropdown-toggle " href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false"> </a>
                <ul className="dropdown-menu">
                 <li><a className="dropdown-item" href="/">Login</a></li>
                 <li><a className="dropdown-item" href="/">Signup</a></li>
                 
                </ul>
              </button>
              
         </div>
          </div>
        </nav>
      </div>   
    </>
  )
}
