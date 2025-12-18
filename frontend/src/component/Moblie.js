import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

export default function Moblie() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortType, setSortType] = useState('default');

  const initialProducts = [
    // Vivo
    { id: 1, name: "Vivo Y200e 5G", price: 15000, brand: "Vivo", image: "https://akm-img-a-in.tosshub.com/indiatoday/images/device/1708645508Vivo-y200e-5g-specs-800x800_one_to_one.jpg?VersionId=jBTRJtoyLUyDOcZyqGkX7LuQpd8DaBJz" },
    { id: 2, name: "Vivo Y28 5G", price: 12000, brand: "Vivo", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVv6Xlh74Ebzn_Ctopfw067h3xKp__6UMAlA&s" },
    { id: 3, name: "Vivo Y02t 5G", price: 10000, brand: "Vivo", image: "./vivoy02 t.jpeg" },
    { id: 4, name: "Vivo Y27 5G", price: 14000, brand: "Vivo", image: "https://5.imimg.com/data5/SELLER/Default/2023/8/334819463/DI/GV/TL/4924047/vivo-y27-burgundy-black-128-gb-6-gb-ram.jpeg" },
    { id: 5, name: "Vivo Y16 5G", price: 11000, brand: "Vivo", image: "vivoy16.jpeg" },
    // Samsung
    { id: 6, name: "Samsung Galaxy M14 5G", price: 16000, brand: "Samsung", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ15Ljo5WqhwQzeAFIfXmAsRJMA2NgugHvC0LYR6F5Cm1vh9cvWsc9fQvbzXurp9kFcESw&usqp=CAU" },
    { id: 7, name: "Samsung Galaxy M35 5G", price: 22000, brand: "Samsung", image: "https://en.smartphones24.org/wp-content/uploads/2024/03/samsung-galaxy-a35-zitrone.webp" },
    { id: 8, name: "Samsung Galaxy F54 5G", price: 28000, brand: "Samsung", image: "https://mobilebolee.com/wp-content/uploads/2023/06/Samsung-Galaxy-F54.jpg" },
    { id: 9, name: "Samsung Galaxy S22 5G", price: 50000, brand: "Samsung", image: "https://images-cdn.ubuy.co.in/6352dd87ff4d2e46a91e4e85-samsung-galaxy-s22-5g-s901u-256gb.jpg" },
    { id: 10, name: "Samsung Galaxy S20 5G", price: 35000, brand: "Samsung", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7C26TkA3FR5WnP2NEIRZO6dFxnqQZHovvyHspskqC7vQsgfp6cENVedXRctIFvX4DILE&usqp=CAU" },
    // OnePlus
    { id: 11, name: "Oneplus Node CE3 lite 5G", price: 20000, brand: "OnePlus", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKT21_8qbmMwWx4dq7EhIDkPZqMp8Je1clfq7nk4zOvKEu_3dFRsFNIj7dGVfdi3FIwDE&usqp=CAU" },
    { id: 12, name: "Oneplus Node 3 5G", price: 32000, brand: "OnePlus", image: "https://www.poojaratele.com/media/catalog/product/cache/28b568fbf82d79c53c9eab7361be58d0/o/n/oneplus-nord-3-5g-tg-thum1.jpg" },
    { id: 13, name: "Oneplus 11R 5G", price: 40000, brand: "OnePlus", image: "https://www.gizmochina.com/wp-content/uploads/2022/10/OnePlus-11R-500x500.jpg" },
    { id: 14, name: "Oneplus 12R 5G", price: 45000, brand: "OnePlus", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5BKUvHFWHey0odLhuUy1zS3OgZJrvZVe78YZ0p-pvqUBDwx_62rMeuth0hmAu6XAjQ70&usqp=CAU" },
    { id: 15, name: "Oneplus N20 5G", price: 25000, brand: "OnePlus", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvnNHNnSEKY7E_oEfOMrVDn5bk5UfI7BOgtA&s" }
  ];

  const getFilteredProducts = () => {
    let sorted = [...initialProducts];

    // Filter
    if (searchTerm) {
      sorted = sorted.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // Sort
    if (sortType === 'low-high') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-low') {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  };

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
    <div className='Mobilepage'>
      <div className='mobilepagecontain'>
        {/* Categories Offcanvas (Kept as is or slightly simplified) */}
        <div className='categai'>
          <button className="btn btn-dark" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasLeft" aria-controls="offcanvasLeft">Categories</button>
          {/* ... (Offcanvas content skipped for brevity, can render if needed) ... */}
        </div>
        <br />

        {/* Slider Code (Simplified structure for readability, keeping functionality) */}
        <div className='homepage_slider'>
          <div id="carouselExample" className="carousel slide">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src="https://hezkart.com/kartimages/kart_image_sliders/10417780613-pro-banner-order-now-mobile.gif" className="d-block w-100" alt="..." height={250} />
              </div>
              {/* ... more slides ... */}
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
        <br />

        {/* Search and Sort Section */}
        <div className="container mb-4">
          <div className="row g-3">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Search Mobiles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <select className="form-select" value={sortType} onChange={(e) => setSortType(e.target.value)}>
                <option value="default">Sort By</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Dynamic Product Grid */}
        <div className="container">
          <div className="row">
            {getFilteredProducts().map(product => (
              <div className="col-12 col-md-4 mb-4" key={product.id}>
                <div className="card h-100 d-flex flex-column align-items-center p-3">
                  <img src={product.image} className="card-img-top" style={{ height: '150px', objectFit: 'contain' }} alt={product.name} />
                  <div className="card-body text-center">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">₹{product.price}</p>
                    <div className="d-flex justify-content-center gap-2">
                      <button className="btn btn-warning" onClick={() => handleAddToCart(product)}>Add to Cart</button>
                      <button className="btn btn-danger" onClick={() => handleAddToWishlist(product)}>❤️ Wishlist</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {getFilteredProducts().length === 0 && <p className='text-center'>No items found</p>}
        </div>
      </div>
    </div>
  );
}
