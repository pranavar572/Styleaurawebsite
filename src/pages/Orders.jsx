import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Orders() {

  const { orders } = useSelector(state => state.orders);

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-4">
        My Orders
      </h2>

      {orders.length === 0 ? (

        <div className="text-center py-5">
          <h4>No orders found!</h4>
          <p className="text-muted">
            You haven't placed any orders yet.
          </p>

          <Link to="/products" className="btn btn-dark mt-3">
            Start Shopping
          </Link>
        </div>

      ) : (

        orders.map(order => (

          <div className="card shadow-sm mb-4" key={order.id}>

            <div className="card-header bg-dark text-white">
              <h5 className="mb-0">Order #{order.id}</h5>
            </div>

            <div className="card-body">

              <p><strong>Customer:</strong> {order.name}</p>
              <p><strong>Order Date:</strong> {order.date}</p>
              <p><strong>Payment:</strong> {order.payment}</p>

              <hr />

              <h6>Ordered Products</h6>

              {order.items.map(item => (
                <div key={item.id} className="d-flex justify-content-between mb-2">
                  <span>{item.name} × {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}

              <hr />

              <h5 className="text-end">
                Total: ₹{order.total}
              </h5>

            </div>
          </div>

        ))

      )}

    </div>
  );
}

export default Orders;