import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

function Category() {
  const { category } = useParams();
  const dispatch = useDispatch();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://styleaura-api.onrender.com/products?category=${category}`)
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(error => {
        console.log(error);
        setLoading(false);
      });
  }, [category]);

  const categoryTitles = {
    dresses: "Women's Casual Dresses",
    shirts: "Men's Casual Shirts",
    sneakers: "Sneakers Collection",
    handbags: "Women's Handbags",
    tshirts: "Men's T-Shirts",
    sunglasses: "Sunglasses"
  };

  if (loading) {
    return <h3 className="text-center py-5">Loading products...</h3>;
  }

  if (products.length === 0) {
    return <h3 className="text-center py-5">Collection not found</h3>;
  }

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-2">
        {categoryTitles[category]}
      </h2>

      <p className="text-center text-muted mb-5">
        Explore our latest collection
      </p>

      <div className="row g-4">

        {products.map(product => (

          <div className="col-md-4" key={product.id}>

            <div className="card h-100 border-0 shadow-sm">

              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: '280px', objectFit: 'cover' }}
              />

              <div className="card-body text-center">

                <h5>{product.name}</h5>

                <h5 className="text-danger">₹{product.price}</h5>

                <button
                  className="btn btn-dark w-100"
                  onClick={() => {
                    dispatch(addToCart({
                      ...product,
                      id: Number(product.id)
                    }));
                    alert(product.name + ' added to cart!');
                  }}
                >
                  Add to Cart
                </button>

              </div>
            </div>

          </div>

        ))}

      </div>
    </div>
  );
}

export default Category;