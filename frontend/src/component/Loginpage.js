
import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react';
import axios from 'axios';


export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();



  axios.defaults.withCredentials = true;
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3005/login', { email, password })
      .then(res => {
        if (res.data.success) {
          localStorage.setItem('userEmail', email);
          navigate('/')
        } else {
          alert("Invalid Credentials")
        }
      })
      .catch(err => console.log(err))
  };

  const showPassword = () => {
    let password = document.getElementById("pass");
    let checkbox = document.getElementById("check");
    if (checkbox.checked == true) {
      password.type = "text";
    } else {
      password.type = "password";
    }

  }
  return (
    <>
      <div className='login-page'>
        <div className='login-parent'>
          <div className='login-cont'>
            <div className='login-child m-3'>
              <div className='transp'>

                <div className='txt-cont'>
                  <label className='mx-3 mb-5 fs-1 font6 text-white'></label>
                  <h4>Gadget Galaxy</h4>
                </div>
              </div>
            </div>
            <div className='login-child2'>
              <form onSubmit={handleSubmit} >
                <div className=' mb-n4 form-childL rounded'>
                  <div className='mb-2 mt-4 d-grid'>
                    <label className='fs-1 font7 px-3 text-dark d-flex align-items-center justify-content-center'>Welcome</label>
                    <label className='fs-6 font7 px-3 mb-5 text-dark d-flex align-items-center justify-content-center'>Enter your email and password to login</label>
                  </div>
                  <div className="login-box">
                    <label className='login-label'>E-mail</label>
                    <input type="email" className='form-contol' id='check1' onChange={(e) => setEmail(e.target.value)} />

                  </div>
                  <div className="login-box">
                    <label className='login-label'>Password</label>
                    <input type="password" className='form-contol' id='check2' onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  <div className='login-box d-flex'>
                    <input className='me-2' type="checkbox" /><span className='text-dark'>  Show Password</span>
                  </div>
                  <div className='login-box'>
                    <button className='btn btn-dark btn-block' id='login-btn'>
                      Login
                    </button>
                    <br />
                    < NavLink to="/signup" className='btn btn-dark btn-block' id='login-btn'>Signup</NavLink>

                  </div>

                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}
