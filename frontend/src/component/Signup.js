import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Signup() {
    const [name, setName] = useState('');
    const [mobile, setMobile] = useState('');
    const [address, setAddress] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:3005/signup", { name, mobile, address, email, password })
            .then(result => {
                let passone = document.getElementById('pass');
                let passree = document.getElementById('repass');
                if (passone.value !== passree.value) {
                    alert("Passwords do not match.");
                } else {
                    console.log(result);
                    navigate('/login');
                }
            })
            .catch(err => console.log(err));
    };

    return (
        <>

            <div className='Signup-page'>

                <div className='signup-parent '>
                    <div className='signup-cont '>
                        <div className='signup-child m-3'>
                            <div className=' signup-transp'>

                                <div className='txt-cont11'>
                                    <label className='mx-3 mb-5 fs-1 font6 text-white'></label>
                                    <h4>Gadget Galaxy</h4>
                                </div>
                            </div>

                        </div>
                        <div className='signup-child2'>
                            <form onSubmit={handleSubmit} >
                                <div className=' mb-n4 form-childLL  rounded'>
                                    <div className='mb-2 mt-4 d-grid'>
                                        <label className='fs-1 font7 px-3 text-dark d-flex align-items-center justify-content-center'>Welcome</label>
                                        <label className='fs-6 font7 px-3   text-dark d-flex align-items-center justify-content-center'>Register here</label>
                                    </div>
                                    <div className="signup-box">
                                        <label className='login-label'>Name</label>
                                        <input type="text" className='form-contol' id='check11' onChange={(e) => setName(e.target.value)} />
                                    </div>
                                    <div className="signup-box">
                                        <label className='login-label'>Mobile</label>
                                        <input type="tel" className='form-contol' id='check22' onChange={(e) => setMobile(e.target.value)} />

                                    </div>

                                    <div className="signup-box">
                                        <label className='login-label'>Address</label>
                                        <input type="text" className='form-contol' id='check33' onChange={(e) => setAddress(e.target.value)} />

                                    </div>

                                    <div className="signup-box">
                                        <label className='login-label'>E-mail</label>
                                        <input type="email" className='form-contol' id='check44' onChange={(e) => setEmail(e.target.value)} />

                                    </div>
                                    <div className="signup-box">
                                        <label className='login-label'>Password</label>
                                        <input type="password" className='form-contol' id='check55' onChange={(e) => setPassword(e.target.value)} />
                                    </div>
                                    <div className="signup-box">
                                        <label className='login-label'>Re-Password</label>
                                        <input type="password" className='form-contol' id='check66' />
                                    </div>
                                    <div className='signup-box'>
                                        <button className='btn btn-dark btn-block' id='login-btn'>
                                            register
                                        </button>
                                        <br />


                                    </div>

                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
