import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Products() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://styleaura-api.onrender.com/collections')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(error => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h3 className="text-center py-5">Loading products...</h3>;
  }

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-2">
        Our Products
      </h2>

      <p className="text-center text-muted mb-5">
        Explore our latest fashion collection
      </p>

      <div className="row g-4">

        {products.map((product) => (
          <div className="col-md-4" key={product.id}>

            <div className="card h-100 border-0 shadow-sm">

              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: "280px", objectFit: "cover" }}
              />

              <div className="card-body text-center">

                <h5 className="fw-semibold">
                  {product.name}
                </h5>

                <Link
                  to={`/category/${product.category}`}
                  className="btn btn-outline-dark w-100"
                >
                  View Collection
                </Link>

              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Products;