import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink, useNavigate } from 'react-router-dom';

export default function Wishlist() {
    const [wishlist, setWishlist] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const email = localStorage.getItem('userEmail');
        if (!email) {
            alert("Please Login First to view wishlist");
            navigate('/loginpage');
            return;
        }

        axios.post('http://localhost:3005/get-wishlist', { email })
            .then(res => {
                setWishlist(res.data.wishlist);
            })
            .catch(err => console.log(err));

    }, [navigate]);

    const removeFromWishlist = (productId) => {
        const email = localStorage.getItem('userEmail');
        axios.post('http://localhost:3005/remove-from-wishlist', { email, productId })
            .then(res => {
                if (res.data.success) {
                    setWishlist(res.data.wishlist);
                }
            })
            .catch(err => console.log(err));
    }

    const moveToCart = (product) => {
        const email = localStorage.getItem('userEmail');
        axios.post('http://localhost:3005/add-to-cart', { email, product })
            .then(res => {
                if (res.data.success) {
                    alert('Moved to cart!');
                    removeFromWishlist(product.id || product._id);
                }
            })
            .catch(err => console.error(err));
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Your Wishlist</h2>
            {wishlist.length === 0 ? (
                <div className="alert alert-info">Your wishlist is empty. <NavLink to="/">Go Shopping</NavLink></div>
            ) : (
                <div className="row">
                    {wishlist.map((item, index) => (
                        <div className="col-12 col-md-4 mb-3" key={index}>
                            <div className="card h-100">
                                <img src={item.image} className="card-img-top" alt={item.name} style={{ maxHeight: '200px', objectFit: 'contain' }} />
                                <div className="card-body text-center">
                                    <h5 className="card-title">{item.name}</h5>
                                    <p className="card-text">Price: ₹{item.price}</p>
                                    <button className="btn btn-warning me-2" onClick={() => moveToCart(item)}>Move to Cart</button>
                                    <button className="btn btn-danger" onClick={() => removeFromWishlist(item._id || item.id)}>Remove</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
