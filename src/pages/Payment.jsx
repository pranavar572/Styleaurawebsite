import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { placeOrder } from '../redux/slices/orderSlice';
import { removeFromCart } from '../redux/slices/cartSlice';

function Payment() {

  const [method, setMethod] = useState('card');

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const orderDetails = location.state;

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!orderDetails || !orderDetails.items) {
      alert('Please go through checkout first!');
      navigate('/checkout');
      return;
    }

    const order = {
      ...orderDetails,
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      payment: method === 'upi' ? 'UPI' : 'Card'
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

      orderDetails.items.forEach((item) => {
        dispatch(removeFromCart(item.id));
      });

      alert('Payment successful!');

      navigate('/orders');

    } catch (error) {
      console.log(error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-4">
        Online Payment
      </h2>

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-sm border-0 p-4">

            <h5 className="mb-3">Select Payment Method</h5>

            <div className="d-flex gap-3 mb-4">

              <button
                type="button"
                className={`btn ${method === 'card' ? 'btn-dark' : 'btn-outline-dark'}`}
                onClick={() => setMethod('card')}
              >
                Credit / Debit Card
              </button>

              <button
                type="button"
                className={`btn ${method === 'upi' ? 'btn-dark' : 'btn-outline-dark'}`}
                onClick={() => setMethod('upi')}
              >
                UPI
              </button>

            </div>

            <form onSubmit={handlePayment}>

              {method === 'card' ? (
                <>
                  <label className="form-label">Cardholder Name</label>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter cardholder name"
                    required
                  />

                  <label className="form-label">Card Number</label>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter card number"
                    required
                  />

                  <div className="row">
                    <div className="col-6">
                      <label className="form-label">Expiry Date</label>
                      <input
                        type="month"
                        className="form-control mb-3"
                        required
                      />
                    </div>

                    <div className="col-6">
                      <label className="form-label">CVV</label>
                      <input
                        type="password"
                        className="form-control mb-3"
                        placeholder="Enter CVV"
                        required
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <label className="form-label">UPI ID</label>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Enter UPI ID"
                    required
                  />
                </>
              )}

              <button type="submit" className="btn btn-dark w-100 mt-3">
                Pay Now
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;