import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink, useNavigate } from 'react-router-dom';

export default function Cartpage() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    if (!email) {
      alert("Please Login First to view cart");
      navigate('/loginpage');
      return;
    }

    axios.post('http://localhost:3005/get-cart', { email })
      .then(res => {
        setCart(res.data.cart);
        calculateTotal(res.data.cart);
      })
      .catch(err => console.log(err));

  }, [navigate]);

  const calculateTotal = (items) => {
    const sum = items.reduce((acc, item) => acc + (item.price || 0), 0);
    setTotal(sum);
  }

  const removeFromCart = (productId) => {
    const email = localStorage.getItem('userEmail');
    axios.post('http://localhost:3005/remove-from-cart', { email, productId })
      .then(res => {
        if (res.data.success) {
          setCart(res.data.cart);
          calculateTotal(res.data.cart);
        }
      })
      .catch(err => console.log(err));
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="alert alert-info">Your cart is empty. <NavLink to="/">Go Shopping</NavLink></div>
      ) : (
        <div className="row">
          <div className="col-md-8">
            {cart.map((item, index) => (
              <div className="card mb-3" key={index}>
                <div className="row g-0">
                  <div className="col-md-4">
                    <img src={item.image} className="img-fluid rounded-start" alt={item.name} style={{ maxHeight: '150px' }} />
                  </div>
                  <div className="col-md-8">
                    <div className="card-body">
                      <h5 className="card-title">{item.name}</h5>
                      <p className="card-text">Price: ₹{item.price}</p>
                      <button className="btn btn-danger" onClick={() => removeFromCart(item._id || item.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-header">
                Summary
              </div>
              <div className="card-body">
                <h5 className="card-title">Total Items: {cart.length}</h5>
                <h4 className="card-text">Total Price: ₹{total}</h4>
                <button className="btn btn-primary w-100 mt-3">Checkout</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
