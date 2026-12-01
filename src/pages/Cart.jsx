import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} from '../redux/slices/cartSlice';

function Cart() {

  const { cartItems } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const total = cartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-4">Shopping Cart</h2>

      {cartItems.length === 0 ? (

        <div className="text-center py-5">
          <h4>Your cart is empty!</h4>
          <Link to="/products" className="btn btn-dark mt-3">
            Continue Shopping
          </Link>
        </div>

      ) : (

        <>
          {cartItems.map(item => (

            <div className="card mb-3 shadow-sm" key={item.id}>
              <div className="card-body">

                <div className="row align-items-center">

                  <div className="col-md-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{height: '120px', objectFit: 'cover'}}
                    />
                  </div>

                  <div className="col-md-3">
                    <h5>{item.name}</h5>
                    <p>₹{item.price}</p>
                  </div>

                  <div className="col-md-3">
                    <button
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                    >
                      -
                    </button>

                    <span className="mx-3">{item.quantity}</span>

                    <button
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => dispatch(increaseQuantity(item.id))}
                    >
                      +
                    </button>
                  </div>

                  <div className="col-md-3">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Remove
                    </button>
                  </div>

                </div>
              </div>
            </div>

          ))}

          <div className="text-end mt-4">
            <h4>Total: ₹{total}</h4>

            <Link to="/products" className="btn btn-outline-dark me-2">
              Continue Shopping
            </Link>

            <Link to="/checkout" className="btn btn-dark">
              Proceed to Checkout
            </Link>
          </div>
        </>

      )}

    </div>
  );
}

export default Cart;