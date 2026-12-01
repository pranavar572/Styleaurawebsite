import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div>

            {/* Hero Section */}
            <section className="container-fluid py-5" style={{ backgroundColor: '#F7F3ED' }}>
                <div className="container py-5">
                    <div className="row align-items-center">

                        <div className="col-md-6">
                            <p className="text-uppercase text-secondary fw-semibold">
                                New Collection 2026
                            </p>

                            <h1 className="display-3 fw-bold">
                                Discover Your <span style={{ color: '#A47755' }}>Style</span>
                            </h1>

                            <p className="lead my-4">
                                Explore the latest fashion trends and find your perfect look.
                                StyleAura brings elegance and comfort together.
                            </p>

                            <Link to="/products" className="btn btn-dark btn-lg px-4">
                                Shop Now
                            </Link>
                        </div>

                        <div className="col-md-6 mt-4 mt-md-0">
                            <img
                                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
                                className="img-fluid rounded-4 shadow"
                                alt="Fashion Collection"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="container py-5">
                <h2 className="text-center fw-bold mb-4">
                    Shop By Category
                </h2>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm">
                            <img
                                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
                                className="card-img-top"
                                alt="Women's Fashion"
                                style={{ height: '280px', objectFit: 'cover' }}
                            />
                            <div className="card-body text-center">
                                <h5 className="fw-bold">Women's Fashion</h5>
                                <Link to="/products" className="btn btn-outline-dark">
                                    Explore
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm">
                            <img
                                src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600"
                                className="card-img-top"
                                alt="Men's Fashion"
                                style={{ height: '280px', objectFit: 'cover' }}
                            />
                            <div className="card-body text-center">
                                <h5 className="fw-bold">Men's Fashion</h5>
                                <Link to="/products" className="btn btn-outline-dark">
                                    Explore
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm">
                            <img
                                src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600"
                                className="card-img-top"
                                alt="Footwear"
                                style={{ height: '280px', objectFit: 'cover' }}
                            />
                            <div className="card-body text-center">
                                <h5 className="fw-bold">Footwear</h5>
                                <Link to="/products" className="btn btn-outline-dark">
                                    Explore
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default Home;