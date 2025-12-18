import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <>
      <div className='navpage'>
        <nav className="navbar navbar-expand-lg ">
          <div className="container-fluid">
            <div className='nav_image'>
              <img src="./2.png" className="img-fluid" alt="..." />
            </div>

            <br />

            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className='d-flex flex-grow-1'>
              <form className="d-flex flex-grow-1">
                <input className="form-control me-1 " style={{ width: "65%" }} type="search" placeholder="Search" aria-label="Search" />
                <button className="btn btn-outline-light" type="submit">Search</button>
              </form>
            </div>
            <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 mx-3 d-flex justify-content end "></ul>
              <div className='navbar-nav'>
                <NavLink to="/loginpage" className="btn btn-outline-light me-2">Login</NavLink>
                <NavLink to="/wishlist" className="btn btn-outline-light me-2">Wishlist</NavLink>
                <NavLink to="/cart" className="btn btn-outline-light me-2">Cart</NavLink>
                <NavLink to="" className="btn btn-outline-light me-2">Home</NavLink>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
