import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { placeOrder } from '../redux/slices/orderSlice';
import { removeFromCart } from '../redux/slices/cartSlice';

function Checkout() {

  const { cartItems } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [payment, setPayment] = useState('Cash on Delivery');

  const total = cartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const handleOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    // Online Payment
    if (payment === 'Online Payment') {

      navigate('/payment', {
        state: {
          name,
          email,
          address,
          phone,
          payment,
          items: cartItems,
          total
        }
      });

      return;
    }

    // Cash on Delivery
    const order = {
      id: Date.now(),
      name,
      email,
      address,
      phone,
      payment,
      items: cartItems,
      total,
      date: new Date().toLocaleDateString()
    };

    try {

      const response = await fetch('https://styleaura-api.onrender.com/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(order)
      });

      if (!response.ok) {
        throw new Error('Failed to save order');
      }

      dispatch(placeOrder(order));

      cartItems.forEach(item => {
        dispatch(removeFromCart(item.id));
      });

      alert('Order placed successfully!');

      navigate('/orders');

    } catch (error) {
      console.log(error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-4">
        Checkout
      </h2>

      <div className="row justify-content-center">

        <div className="col-md-7">

          <div className="card shadow-sm border-0 p-4">

            <form onSubmit={handleOrder}>

              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Delivery Address</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label">Payment Method</label>

                <select
                  className="form-select"
                  value={payment}
                  onChange={(e) => setPayment(e.target.value)}
                >
                  <option>Cash on Delivery</option>
                  <option>Online Payment</option>
                </select>
              </div>

              <h5 className="my-4">
                Total Amount: ₹{total}
              </h5>

              <button
                type="submit"
                className="btn btn-dark w-100"
              >
                Place Order
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;