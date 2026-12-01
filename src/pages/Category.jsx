import React from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

function Category() {

  const { category } = useParams();
  const dispatch = useDispatch();

  const collections = {

    dresses: {
      title: "Women's Casual Dresses",
      products: [
        { id: 13, name: "Floral Summer Dress", price: 1299, image: "https://plus.unsplash.com/premium_photo-1661591016888-cc91af06600b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 14, name: "Elegant Casual Dress", price: 1499, image: "https://images.unsplash.com/photo-1499939667766-4afceb292d05?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 15, name: "Party Wear Dress", price: 1799, image: "https://plus.unsplash.com/premium_photo-1760466051070-bb7ba235fbc9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 16, name: "Summer Midi Dress", price: 1199, image: "https://plus.unsplash.com/premium_photo-1744101698258-7d76d8a82992?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 17, name: "Formal Dress", price: 1399, image: "https://images.unsplash.com/photo-1716662318500-e25234acc669?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 18, name: "Classic White Dress", price: 1599, image: "https://plus.unsplash.com/premium_photo-1661380880759-93a4bb5b68d9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }
      ]
    },

    shirts: {
      title: "Men's Casual Shirts",
      products: [
        { id: 19, name: "Blue Casual Shirt", price: 899, image: "https://images.unsplash.com/photo-1618591552964-837a5a315fb2?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 20, name: "White Cotton Shirt", price: 999, image: "https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 21, name: "Checked Shirt", price: 1099, image: "https://images.unsplash.com/photo-1698857494817-d244cb4231a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 22, name: "Black Casual Shirt", price: 1199, image: "https://images.unsplash.com/photo-1743013176101-cc25e3bba5af?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 23, name: "Printed Shirt", price: 999, image: "https://plus.unsplash.com/premium_photo-1687989651138-6f743f961dc2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 24, name: "Linen Casual Shirt", price: 1299, image: "https://images.unsplash.com/photo-1660598524065-6116cdc3163e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }
      ]
    },

    sneakers: {
      title: "Sneakers Collection",
      products: [
        { id: 25, name: "Red Sports Sneakers", price: 1599, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 26, name: "White Sneakers", price: 1799, image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 27, name: "Classic Casual Sneakers", price: 1499, image: "https://images.unsplash.com/photo-1620989928625-08536e746255?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 28, name: "Black Sneakers", price: 1899, image: "https://images.unsplash.com/photo-1641997465126-c73cc4070337?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 29, name: "Running Sneakers", price: 1999, image: "https://images.unsplash.com/photo-1709258228137-19a8c193be39?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 30, name: "Street Style Sneakers", price: 1699, image: "https://images.unsplash.com/photo-1619466122087-e1ff06cf234b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }
      ]
    },

    handbags: {
      title: "Women's Handbags",
      products: [
        { id: 31, name: "Classic Handbag", price: 1199, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
        { id: 32, name: "Leather Handbag", price: 1599, image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500" },
        { id: 33, name: "Shoulder Bag", price: 999, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500" },
        { id: 34, name: "Mini Handbag", price: 899, image: "https://images.unsplash.com/photo-1751107386020-f8f69ae5c16c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 35, name: "Party Handbag", price: 1399, image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500" },
        { id: 36, name: "Casual Tote Bag", price: 1099, image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500" }
      ]
    },

    tshirts: {
      title: "Men's T-Shirts",
      products: [
        { id: 37, name: "Classic White T-Shirt", price: 699, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
        { id: 38, name: "Black Cotton T-Shirt", price: 599, image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500" },
        { id: 39, name: "Printed T-Shirt", price: 799, image: "https://images.unsplash.com/photo-1628010149198-0e4ddb9f2ae7?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 40, name: "Oversized T-Shirt", price: 899, image: "https://plus.unsplash.com/premium_photo-1671656349283-a4144b433f92?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 41, name: "Casual Blue T-Shirt", price: 749, image: "https://plus.unsplash.com/premium_photo-1750686983379-3c0328382f24?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 42, name: "Round Neck T-Shirt", price: 649, image: "https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }
      ]
    },

    sunglasses: {
      title: "Sunglasses",
      products: [
        { id: 43, name: "Classic Black Sunglasses", price: 499, image: "https://images.unsplash.com/photo-1610136649349-0f646f318053?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 44, name: "Round Sunglasses", price: 599, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 45, name: "Retro Sunglasses", price: 699, image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500" },
        { id: 46, name: "Brown Sunglasses", price: 549, image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 47, name: "Fashion Sunglasses", price: 799, image: "https://plus.unsplash.com/premium_photo-1693222144292-64a9fb92219b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
        { id: 48, name: "Aviator Sunglasses", price: 649, image: "https://images.unsplash.com/photo-1733154286760-751f2ac81335?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" }
      ]
    }

  };

  const selectedCategory = collections[category];

  if (!selectedCategory) {
    return <h3 className="text-center py-5">Collection not found</h3>;
  }

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-2">
        {selectedCategory.title}
      </h2>

      <p className="text-center text-muted mb-5">
        Explore our latest collection
      </p>

      <div className="row g-4">

        {selectedCategory.products.map(product => (

          <div className="col-md-4" key={product.id}>

            <div className="card h-100 border-0 shadow-sm">

              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{height: '280px', objectFit: 'cover'}}
              />

              <div className="card-body text-center">

                <h5>{product.name}</h5>

                <h5 className="text-danger">₹{product.price}</h5>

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

export default Category;