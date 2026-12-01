import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { Link } from 'react-router-dom';

function Products() {
    const dispatch = useDispatch();

    const products = [
        {
            id: 1,
            name: "Women's Casual Dress",
            price: 1299,
            image: "https://plus.unsplash.com/premium_photo-1661494089167-47128ee0038c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        },
        {
            id: 2,
            name: "Men's Casual Shirt",
            price: 899,
            image: "https://plus.unsplash.com/premium_photo-1725075088969-73798c9b422c?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        },
        {
            id: 3,
            name: "Classic Sneakers",
            price: 1599,
            image: "https://images.unsplash.com/photo-1588099768550-4014589e03e0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        },
        {
            id: 4,
            name: "Women's Handbag",
            price: 1199,
            image: "https://media.istockphoto.com/id/1271796113/photo/women-is-holding-handbag-near-luxury-car.webp?a=1&b=1&s=612x612&w=0&k=20&c=x8oxK-1ByIUdks4SIndcB49L7JXIHgwsenGpEt7B1tk="
        },
        {
            id: 5,
            name: "Men's T-Shirt",
            price: 699,
            image: "https://plus.unsplash.com/premium_photo-1673125287363-b4e837f1215f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        },
        {
            id: 6,
            name: "Sunglasses",
            price: 499,
            image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    ];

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

                                <p className="text-muted mb-1">
                                  
                                </p>

                                <h5 className="fw-semibold">
                                    {product.name}
                                </h5>

                                <Link
                                    to={
                                        product.id === 1 ? "/category/dresses" :
                                            product.id === 2 ? "/category/shirts" :
                                                product.id === 3 ? "/category/sneakers" :
                                                    product.id === 4 ? "/category/handbags" :
                                                        product.id === 5 ? "/category/tshirts" :
                                                            "/category/sunglasses"
                                    }
                                    className="btn btn-outline-dark w-100 mb-2"
                                >
                                    View Collection
                                </Link>

                                <button
                                    className="btn btn-dark w-100"
                                    onClick={() => {
                                        dispatch(addToCart(product));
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

export default Products;