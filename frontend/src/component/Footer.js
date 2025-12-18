import React from 'react'

export default function Footer() {
  return (
    <>
      <footer className="bg-dark text-white">
            <hr className='border-4' />
            <div className="container py-5">
                <div className="row align-items-center">
                    <div className="col-md-4 mb-4">
                        <div className="footer_title fw-bolder border-bottom pb-2 mb-3">Our Company</div>
                        <ul className="list-unstyled">
                            <li className="mb-1">Privacy Policy</li>
                            <li className="mb-1">Terms of Sale</li>
                            <li className="mb-1">Terms of Use</li>
                            <li className="mb-1">Report Abuse</li>
                            <li className="mb-1">Products Under Certification</li>
                            <li className="mb-1">FAQ</li>
                        </ul>
                    </div>
                    <div className="col-md-4 mb-4">
                        <div className="footer_title fw-bolder border-bottom pb-2 mb-3">About As</div>
                        <ul className="list-unstyled">
                          <h9>our innovations are driven by consumer and customer needs. Helping people to live healthily and prevent disease. Giving clinicians the tools they need to make a precision diagnosis and deliver personalized treatment. Aiding the patient's recovery at home in the community. All supported by a seamless flow of data.</h9>  
                        </ul>
                    </div> 
                    <br/>
                    <div className="col-md-4 mb-4">
                        <div className="footer_title fw-bolder justify-content-center border-bottom pb-2 mb-3 ">Contact Us </div>
                        <h8 className= "tee text-info"> Gadget Galaxy</h8><br/>
                        <h8> Address :- jaipur , Rajasthan</h8><br/>
                        <h8> Contact as :- 9876054321</h8><br/>
                        <h8> Email :- ritikatiwari702@gmail.com</h8><br/>
                        <br/>
                        <ul className="list-unstyled  d-flex ">
                        <li className="nav-item"><a href="https://www.whatsapp.com/" className="nav-link px-2 text-white">
                            <img src="/what.png" alt="" style={{width:"30px"}}/>
                              </a></li>
                       <li className="nav-item"><a href="https://twitter.com/" className="nav-link px-2 text-white">
                     <img src="/twi.png" alt="" style={{width:"30px"}}/>
                         </a></li>
       
                        <li className="nav-item"><a href="https://in.linkedin.com/" className="nav-link px-2 text-white">
                     <img src="/link.png" alt="" style={{width:"30px"}}/>
                           </a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <hr className='border-4' />
        </footer>
    </>
  )
}
