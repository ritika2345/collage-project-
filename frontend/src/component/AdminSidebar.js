import React from 'react'

export default function AdminSidebar() {
  return (
   <>
       <div className= 'Adminsidebar'> 
 <div className='categai'>
<button className="btn btn-dark" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasLeft" aria-controls="offcanvasLeft">Admin</button>
<div className="offcanvas offcanvas-start" tabindex="1" id="offcanvasLeft" aria-labelledby="offcanvasLeftLabel">
 <div className="offcanvas-header">
<h5 className="offcanvas-title" id="offcanvasLeftLabel">Dashbord</h5>  
<button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
</div>
<div className="offcanvas-body">
<button className="btn dropdown btn-text-light me-5">
                <a className="nav-link dropdown-toggle " href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">Products</a>
                <ul className="dropdown-menu">
                 <li><a className="dropdown-item" href="/">Login</a></li>
                 <li><a className="dropdown-item" href="/">Signup</a></li>
                 
                </ul>
              </button>      
</div>
</div>
</div>
</div>
 
   </>
  )
}
