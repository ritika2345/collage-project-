import React from 'react'
import { NavLink } from 'react-router-dom'

import axios from 'axios';

export default function Homepage() {

  const handleAddToCart = (product) => {
    const email = localStorage.getItem('userEmail');
    if (!email) {
      alert('Please login first');
      return;
    }
    axios.post('http://localhost:3005/add-to-cart', { email, product })
      .then(res => {
        if (res.data.success) {
          alert('Added to cart!');
        }
      })
      .catch(err => console.error(err));
  };

  const handleAddToWishlist = (product) => {
    const email = localStorage.getItem('userEmail');
    if (!email) {
      alert('Please login first');
      return;
    }
    axios.post('http://localhost:3005/add-to-wishlist', { email, product })
      .then(res => {
        if (res.data.success) {
          if (res.data.message) alert(res.data.message);
          else alert('Added to wishlist!');
        }
      })
      .catch(err => console.error(err));
  };

  return (
    <>
      <div className='homepagee'>
        <section className='container section-1' style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div className="first">
            <NavLink to="moblie" type="button" className="btn d-flex flex-column align-items-center">
              <img src="./moblie.jpeg" className="d-block" alt="Mobile" height={45} />
              Mobile & Accessories
            </NavLink>
          </div>

          <div className="first">
            <NavLink to="laptoppage" type="button" className="btn  d-flex flex-column align-items-center">
              <img src="./laptop.png" className="d-block" alt="Laptop / Desktop" height={45} />
              Laptop / Desktop
            </NavLink>
          </div>
          <div className="first">
            <NavLink to="kichen" type="button" className="btn   d-flex flex-column align-items-center " >
              <img src="./kichen.jpg" className="d-block " alt="..." height={45} />
              Kichen Appliances </NavLink>
          </div>
          <div className="first">
            <NavLink to="homeap" type="button" className="btn   d-flex flex-column align-items-center " >
              <img src="./home.jpeg" className="d-block " alt="..." height={45} />
              Home Appliances </NavLink>
          </div>
          <div className="first">
            <NavLink to="health" type="button" className="btn   d-flex flex-column align-items-center " >
              <img src="./health.jpeg" className="d-block " alt="..." height={45} />
              Health Appliances </NavLink>
          </div>
          <div className="first">
            <NavLink to="personal_care" type="button" className="btn   d-flex flex-column align-items-center " >
              <img src="./P_care.webp" className="d-block " alt="..." height={45} />
              Personal Care </NavLink>
          </div>
          <div className="first">
            <NavLink to="headphone" type="button" className="btn   d-flex flex-column align-items-center " >
              <img src="./headphone.avif" className="d-block " alt="..." height={45} />
              Headphone & Speaker </NavLink>
          </div>



        </section>

        <div className='homepage_slider'>
          <div id="carouselExample" className="carousel slide">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src=" https://craftbymerlin.com/cdn/shop/collections/Iphone_New_Banner.jpg?v=1662834915" className="d-block w-100" alt="..." height={270} />
              </div>
              <div className="carousel-item">
                <img src="https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/437972dc-0053-4b4f-b817-6247b6bc5463._CR0%2C0%2C3000%2C1500_.jpg" className="d-block w-100" alt="..." height={270} />
              </div>
              <div className="carousel-item">
                <img src="https://pbs.twimg.com/media/EyWs-lzXIAA3bYW.jpg" className="d-block w-100" alt="..." height={270} />
              </div>
              <div className="carousel-item">
                <img src=" https://images-eu.ssl-images-amazon.com/images/G/31/img20/Smallappliances/COOP_20/Usha/Cook_Range_1242x450.jpg" className="d-block w-100" alt="..." height={270} />
              </div>
              <div className="carousel-item">
                <img src="https://shop-eat-surf.com/wp-content/uploads/2023/06/SKDY-Press-Image-scaled.jpeg" className="d-block w-100" alt="..." height={270} />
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

        <h2 >Best SmartPhone  </h2>
        <br />
        <div className="container text-center">
          <div className="row">
            <div className="col-12 col-md-4 mb-3">
              <div className="card" >
                <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9hvZSul5n2HilX5-vBZYT5vOUMq-cr10tPg&s" className="card-img-top" alt="..." height={200} />
              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src="./SAMSUNG_S24.avif" className="card-img-top" alt="..." height={200} />
              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src="https://www.gizmochina.com/wp-content/uploads/2022/12/FkUycbzWIAATy1r.jpeg
                 " className="card-img-top" alt="..." height={200} />
              </div>
            </div>
          </div>
        </div>
        <div className="imgg" style={{ display: 'flex', justifyContent: 'center' }}>
          <img src="https://images.squarespace-cdn.com/content/v1/55c38339e4b0e4120b15ea58/1584659062176-XLJZKY01OUTIDCSSGMS6/2.gif?format=1500w" className="d-block w-50" alt="..." height={260} />
        </div>
        <h2> Top Laptop </h2>
        <div className="container text-center">
          <div className="row">
            <div className="col">
              <div className="card" >
                <img src=" https://m.media-amazon.com/images/I/61HVYZ9qccL.jpg" className="card-img-top" alt="..." height={200} />

              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIzchgxb8wWQL4CHjxuXQi_aQYysgUWRv29A&s" className="card-img-top" alt="..." height={200} />

              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy1VuhqnBVYCM_TvgnOJ_22Xne_oND22lzMmnk-pBhaQ&s " className="card-img-top" alt="..." height={200} />

              </div>
            </div>
          </div>
        </div>
        <br />
        <div className='heee ' style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="imgg">
            <img src=" https://technosports.co.in/wp-content/uploads/2021/07/boAt-Immortal-1000D-IM1000D-Launch-Date__TechnoSports.co_.in_.gif" className="d-block w-90 m-4" alt="..." height={280} />
          </div>

          <div className="imgg">
            <img src="https://media.licdn.com/dms/image/C4D22AQE5J9GhB7KkTQ/feedshare-shrink_800/0/1618587842080?e=2147483647&v=beta&t=90APEP5MG4QkQfb8KysuKSpM4DQgz4fUpI-TPgZ1PBQ" className="d-block w-90 m-4" alt="..." height={280} />
          </div>

          <div className="imgg">
            <img src="  https://mir-s3-cdn-cf.behance.net/project_modules/disp/6b4328105433727.5f78fe8c6ce41.gif" className="d-block w-90 m-4" alt="..." height={280} />
          </div>

        </div>


        <h2> Top Home Appliances </h2>
        <div className="container text-center">
          <div className="row">
            <div className="col">
              <div className="card" >
                <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsAU2lGxS41iyWUlzveIq0HPWtdseMIkWIFA&s" className="card-img-top" alt="..." height={200} />
              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src="https://shiningbulb.com/wp-content/uploads/Orient-Wendy-1200mm-Ceiling-Fan-with-Remote-Topaz-GoldBrown-6.jpg " className="card-img-top" alt="..." height={200} />

              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src=" https://i.dawn.com/primary/2022/03/62397af1457d4.png " className="card-img-top" alt="..." height={200} />
              </div>
            </div>
          </div>
        </div>
        <br />
        <div className="imgg">
          <img src=" https://images-eu.ssl-images-amazon.com/images/G/31/img21/TVs/Sabeer/BAU_JAN/JAN_ART/POSTART_BAU/LG_Store_banner_1242x450.gif" className="d-block w-100" alt="..." height={250} />
        </div>
        <br />
        <h1>Grooming with Style</h1>
        <div className="container text-center">
          <div className="row">
            <div className="col">
              <div className="card" >
                <img src=" https://ik.imagekit.io/anscommerce/image/tr:e-sharpen-01,h-350,w-350,cm-pad_resize/data/philipspc/24jan2024/BHS526_00_2.jpg" className="card-img-top" alt="..." height={200} />

              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src=" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe537ThhvgavHHXroGzV5hBypQ657i4AppAz6KqQpuww&s" alt="..." height={200} />
              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src="   https://5.imimg.com/data5/SELLER/Default/2022/3/CH/NJ/KV/120839976/fhsfghs-500x500.jpg" className="card-img-top" alt="..." height={200} />

              </div>
            </div>
          </div>
        </div>

        <br />
        <div className="imgg">
          <img src=" https://images-eu.ssl-images-amazon.com/images/G/31/pca/groomingstudio/ingress-mob.gif " className="d-block w-100" alt="..." height={250} />
        </div>
        <br />
        <h1>Cooking </h1>
        <div className="container text-center">
          <div className="row">
            <div className="col">
              <div className="card" >
                <img src="  https://cslifestyle.in/public/uploads/all/naRK8xVhwY5N91YvB1WlMIqc3MmoYzE5HFNHAQFZ.jpg" className="card-img-top" alt="..." height={200} />

              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src="  https://cdn.staticans.com/live/image/philips/product/286_202306130139_Airfrer_Banner_desktop.jpg" alt="..." height={200} />
              </div>
            </div>
            <div className="col">
              <div className="card"  >
                <img src="https://i.pinimg.com/originals/79/78/47/79784757a8ee22758e1d4003fd02c6f3.png" className="card-img-top" alt="..." height={200} />

              </div>
            </div>
          </div>
        </div>
        <br />
        <div className="imgg">
          <img src="  https://i.pinimg.com/originals/80/25/e2/8025e27f9b6fd584abde494263d284b3.gif " className="d-block w-100" alt="..." height={250} />
        </div>
        <br />
        <div className=' homepagelast_slider'>
          <h2>Health and Personal Care </h2>
          <div className='container last_slider1'>
            <section className='container section-4' style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="first">
                <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center">
                  <img src=" https://images.philips.com/is/image/philipsconsumer/d612d54ec56b4df4bdebae7d00ba7869?wid=420&hei=360&$jpglarge$" className="d-block w-90" alt="Mobile" height={150} />Philips Hair Straighter</NavLink>
              </div>
              <div className="first">
                <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnbztudinto-VmzCqQ278rAfuEK2XP7GZfwR9fQle31_2PMS8wAhhF2iH4tqUSUeSZrZ8&usqp=CAU  " className="d-block w-70" alt="Mobile" height={150} />Panasonic Hair Roller
                </NavLink>
              </div>
              <div className="first">
                <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Qz51fc_qwCjJblBOJIecNZNmNT-OcN01yggC5o1DUw&s" className="d-block w-70" alt="Watch" height={150} />VEGA Hair Dryer </NavLink>
              </div>

              <div className="first">
                <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center">
                  <img src="  https://images.philips.com/is/image/philipsconsumer/1559f18d65a34d0980fdae7b00ecbdbe?$jpglarge$&wid=1250" className="d-block w-90" alt="Mobile" height={150} /> Philips Epilators</NavLink>
              </div>

              <div className="first">
                <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
                  <img src=" https://m.media-amazon.com/images/I/61lX2fImZSL.jpg" className="d-block w-70" alt="Watch" height={150} />Dr.Trust</NavLink>
              </div>
              <div className="first">
                <NavLink to="/" type="button" className="btn d-flex flex-column align-items-center ">
                  <img src="  https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4sNrI2Vz_2ICCa3dGKv5gl7RPMGOinjCPfPM4QRD2KSIcl6Nbq0ggAk-8t8sw6rDMT00&usqp=CAU" className="d-block w-70" alt="Watch" height={150} />Thermometer</NavLink>
              </div>

            </section>
          </div>
        </div>
        <br />
        <div className="imgg">
          <img src="https://m.media-amazon.com/images/G/31/img24hp/boAt/13th/march/1400x800._CB579041291_.gif" className="d-block w-100" alt="..." height={250} />
        </div>
      </div>
    </>
  )
}
