import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Kichen() {
  return (
    <>
    <div className='Mobilepage'>
        <div className='mobilepagecontain'> 

 <div className='categai'>
<button className="btn btn-dark" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasLeft" aria-controls="offcanvasLeft">Categories</button>
<div className="offcanvas offcanvas-start" tabindex="1" id="offcanvasLeft" aria-labelledby="offcanvasLeftLabel">
 <div className="offcanvas-header">
<h5 className="offcanvas-title" id="offcanvasLeftLabel">Kichen Appliances</h5>  
<button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
</div>
<div className="offcanvas-body">
<section className='container section-2' >
  <div className="column">
    <div className="first">
      <NavLink to="moblie" type="button" className="btn d-flex flex-column align-items-center">
        <img src="https://ohlocal-media.s3.amazonaws.com/media/MI126369PR.jpg" className="d-block" alt="Mobile" height={100} />
        Mixer Grinder
      </NavLink>
    </div>
    <div className="first">
      <NavLink to="laptoppage" type="button" className="btn  d-flex flex-column align-items-center">
        <img src="https://shop.ttkprestige.com/media/catalog/product/4/1/41409-IMG1.jpg" className="d-block" alt="Laptop / Desktop"  height={100} />
        Air Fryers
      </NavLink>
    </div>
    <div className="first">
      <NavLink to="kichen" type="button" className="btn   d-flex flex-column align-items-center " >
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiufqbgv5BcCCvQjl1ecJDHsi5p-BR1aCAdw&s" className="d-block " alt="..." height={100} />
        Sandwich makers & tooster
      </NavLink>
    </div>
  </div>

  <div className="column">
    <div className="first">
      <NavLink to="" type="button" className="btn   d-flex flex-column align-items-center " >
        <img src="https://www.jagranimages.com/images/newimg/25042023/25_04_2023-best_water_purifier_23394810.webp" className="d-block " alt="..." height={100} />
        Water Purifiers
      </NavLink>
    </div>
    <div className="first">
      <NavLink to="" type="button" className="btn   d-flex flex-column align-items-center " >
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9aNwPMYN2bMz4sFilF2eRW66xAIcvV7oBOm9aFpPufgUhij92evETq73iXZxA5KuSXwk&usqp=CAU" className="d-block " alt="..." height={100} />
        Refigerators
      </NavLink>
    </div>
    <div className="first">
      <NavLink to="" type="button" className="btn   d-flex flex-column align-items-center " >
        <img src="https://www.lg.com/content/dam/channel/wcms/in/images/spec/MC3286BRUM-Tech-Specs-Dimension-M.jpg" className="d-block " alt="..." height={100} />
        Microwave Ovens
      </NavLink>
    </div>
  </div>

  <div className="column">
    <div className="first">
      <NavLink to="" type="button" className="btn   d-flex flex-column align-items-center " >
        <img src="https://images.philips.com/is/image/philipsconsumer/b3bff803c82942979af1ad27012a72f9?$jpglarge$&wid=1250" className="d-block " alt="..." height={100} />
        Kettles
      </NavLink>
    </div>
    
  </div>
</section>

</div>
</div>
</div>
             
<br/>
 <div className='homepage_slider'>
<div id="carouselExample" className="carousel slide">
<div className="carousel-inner">
  <div className="carousel-item active">
    <img src=" https://hafeleappliances.com/images/products/SMALL%20APPLIANCES/Home%20Page%20Banner%201366%20x%20490%201.jpg" className="d-block w-100" alt="..." height={250}/>
  </div>
  <div className="carousel-item">
    <img src="https://m.media-amazon.com/images/S/aplus-media/vc/30809142-a37e-4627-93e0-a1e20a1bbc20.__CR0,0,4042,1250_PT0_SX970_V1___.jpg" className="d-block w-100" alt="..." height={250}/>
  </div>
  <div className="carousel-item">
    <img src="https://www.amazon.in/images/S/aplus-media/sota/d24a7de5-894b-4e3a-9561-a0afe2baa164._SR970,300_.jpg" className="d-block w-100" alt="..." height={250}/>
  </div>
  <div className="carousel-item">
    <img src="https://www.kent.co.in/images/banner/banner-bg.jpg" className="d-block w-100" alt="..." height={250}/>
  </div>
  <div className="carousel-item">
    <img src=" https://thebftonline.com/wp-content/uploads/2023/03/LG.jpg" className="d-block w-100" alt="..." height={250}/>
  </div>
</div>
<button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
  <span className="visually-hidden">Previous</span>
</button>
<button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
  <span className="carousel-control-next-icon" aria-hidden="true"></span>
  <span className="visually-hidden">Next</span>
</button>
</div>
</div>
<br/>
<br/>
    <h2> Top Deals  </h2>
        <div className="container text-center">
            <div className="row">
              <div className="col">
                 <div className="card" >
                   <img src=" https://5.imimg.com/data5/SELLER/Default/2022/11/HJ/XL/WS/159055594/bajaj-juvel-mixer-grinders-500x500.jpg" className="card-img-top" alt="..." height={200}/>
                   </div>
                </div>
              <div className="col">
               <div className="card"  >
                  <img src=" https://cdn.anscommerce.com/live/image/catalog/brandstore/philips/phase1listing/hd9252_90/HD9252_90Feature_No1Fryer_460x330pxls.jpg" className="card-img-top" alt="..." height={200}/>
                  
                </div>
               </div>
             <div className="col">
               <div className="card"  >
                 <img src="  https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXrtI-kTZpHYHa4WMn4XpmZxcQFxtGhAMIIQ&s  " className="card-img-top" alt="..." height={200}/>
                 </div>
              </div>
             </div>
           </div>
        <br/>
           <div className="container text-center">
            <div className="row">
              <div className="col">
                 <div className="card" >
                   <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv6Lk_WEEIZeeGT-qKua8_E16yGUU-5TofPA&s" className="card-img-top" alt="..." height={200}/>
                   
                 </div>
               </div>
              <div className="col">
               <div className="card"  >
                  <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQHR2VjY7O1rQhexd_xs6iyNF4C9J0vD3RTA&s" alt="..." height={200}/>
                </div>
               </div>
             <div className="col">
               <div className="card"  >
                 <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXE2JlNmBmgfp55K9hbJGMbIVxeY5bh2gXHg&s " className="card-img-top" alt="..." height={200}/>
                  
                  </div>
              </div>
             </div>
           </div>
<br/>
<br/>
<div className="imgg">
    <img src=" ushabanner.jpeg" className="d-block w-100" alt="..." height={250}/>
  </div>    
  <br/>
<br/>
          

      
<h1> Crispy, Healthy , Delicious| Air fryers</h1>
       <section className='container section-3' style={{ display: 'flex', justifyContent: 'center' }}>
          
      <div className="first">
        <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center">
          <img src=" https://www.snfonline.com.my/cdn/shop/files/4VfNKz5e64e3369b9eef6_1692612251_800x.jpg?v=1708413727"className="d-block w-70" alt="Mobile" height={150} />Philips
        </NavLink>
      </div>
      <div className="first">
        <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
          <img src="https://n1.sdlcdn.com/imgs/a/1/9/Prestige-Air-Fryer-2-2-SDL081830228-1-19bc5.jpg" className="d-block w-70" alt="Watch"  height={150} />Prestige</NavLink>
      </div>
      <div className="first">
        <NavLink to="/" type="button" className="btn  d-flex flex-column align-items-center">
          <img src="https://www.havells.com/HavellsProductImages/HavellsIndia/Content/Consumer/Appliances/Cooking/Air-fryer/GHFFPEKK140/cover.png" className="d-block w-80" alt="Laptop / Desktop"  height={150} />Havells
        </NavLink>
      </div>
       <div className="first">
            <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center">
              <img src="  https://5.imimg.com/data5/NC/XX/MY-3407885/bajaj-afx7-air-fryer.jpg"className="d-block w-90" alt="Mobile" height={150} />Bajaj</NavLink>
          </div>
          <div className="first">
            <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
              <img src="https://www.jiomart.com/images/product/original/494226989/usha-ichef-5-5-litres-smart-air-fryer-white-digital-o494226989-p605975086-2-202311212052.jpeg?im=Resize=(420,420)" className="d-block w-70" alt="Watch"  height={150} />Usha </NavLink>
          </div>  
          <div className="first">
            <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
              <img src=" https://m.media-amazon.com/images/I/51Yb7OorFVL._AC_UF894,1000_QL80_.jpg" className="d-block w-70" alt="Watch"  height={150} />Pigeon</NavLink>
          </div>   
         </section>
<br/>
<br/>
               
<h1> </h1>
       <section className='container section-3' style={{ display: 'flex', justifyContent: 'center' }}>
          
      <div className="first">
        <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center">
          <img src=" https://www.snfonline.com.my/cdn/shop/files/4VfNKz5e64e3369b9eef6_1692612251_800x.jpg?v=1708413727"className="d-block w-70" alt="Mobile" height={150} />Philips
        </NavLink>
      </div>
      <div className="first">
        <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
          <img src="https://n1.sdlcdn.com/imgs/a/1/9/Prestige-Air-Fryer-2-2-SDL081830228-1-19bc5.jpg" className="d-block w-70" alt="Watch"  height={150} />Prestige</NavLink>
      </div>
      <div className="first">
        <NavLink to="/" type="button" className="btn  d-flex flex-column align-items-center">
          <img src="https://www.havells.com/HavellsProductImages/HavellsIndia/Content/Consumer/Appliances/Cooking/Air-fryer/GHFFPEKK140/cover.png" className="d-block w-80" alt="Laptop / Desktop"  height={150} />Havells
        </NavLink>
      </div>
       <div className="first">
            <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center">
              <img src="  https://5.imimg.com/data5/NC/XX/MY-3407885/bajaj-afx7-air-fryer.jpg"className="d-block w-90" alt="Mobile" height={150} />Bajaj</NavLink>
          </div>
          <div className="first">
            <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
              <img src="https://www.jiomart.com/images/product/original/494226989/usha-ichef-5-5-litres-smart-air-fryer-white-digital-o494226989-p605975086-2-202311212052.jpeg?im=Resize=(420,420)" className="d-block w-70" alt="Watch"  height={150} />Usha </NavLink>
          </div>  
          <div className="first">
            <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
              <img src=" https://m.media-amazon.com/images/I/51Yb7OorFVL._AC_UF894,1000_QL80_.jpg" className="d-block w-70" alt="Watch"  height={150} />Pigeon</NavLink>
          </div>   
         </section>
      </div>
      </div>
    </>
  )
}
