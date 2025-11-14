import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Productapi = () => {
  const apiUrl = 'http://localhost:5000/api/products';
  const [post, setPost] = useState([]);
  const [cart, setCart] = useState([]);
  const [updateData, setUpdateData] = useState(null);

  // Fetch products
  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${apiUrl}/product`);
      setPost(res.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Add to cart
  const handleAddToCart = (item) => {
    const isAlreadyInCart = cart.find((cartItem) => cartItem._id === item._id);
    if (!isAlreadyInCart) {
      setCart([...cart, { ...item, quantity: 1 }]);
    } else {
      alert('Item already in cart!');
    }
  };

  // Change quantity
  const handleQuantityChange = (id, delta) => {
    setCart(cart.map(item =>
      item._id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ));
  };

  // Total bill
  const getTotalBill = () => {
    return cart.reduce((acc, item) => acc + item.Price * item.quantity, 0);
  };

  // Update product
  const handleUpdate = async () => {
    if (!updateData) return;

    try {
      await axios.put(`${apiUrl}/update/${updateData._id}`, updateData);
      alert('Item updated successfully!');
      setUpdateData(null);
      fetchPosts();
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${apiUrl}/delete/${id}`);
      alert('Item deleted successfully!');
      fetchPosts();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">API Calling</h1>

      {/* Cart Summary */}
      <div className="mb-4">
        <h4>Cart Items: {cart.length}</h4>
        {cart.length > 0 && (
          <div className="card p-3">
            <ul className="list-group mb-3">
              {cart.map((item, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{item.Productname}</strong><br />
                    ₹{item.Price} x {item.quantity} = ₹{item.Price * item.quantity}
                  </div>
                  <div>
                    <button className="btn btn-sm btn-secondary mx-1" onClick={() => handleQuantityChange(item._id, -1)}>-</button>
                    <button className="btn btn-sm btn-secondary mx-1" onClick={() => handleQuantityChange(item._id, 1)}>+</button>
                  </div>
                </li>
              ))}
            </ul>
            <h5>Total: ₹{getTotalBill()}</h5>
          </div>
        )}
      </div>

      {/* Product Cards */}
      <div className="row">
        {post.map((e, index) => (
          <div key={index} className="col-sm-6 col-md-4 col-lg-3 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={e.ImageUrl}
                className="card-img-top"
                alt={e.Productname}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title">{e.Productname}</h5>
                <p className="card-text"><strong>Description:</strong> {e.Description}</p>
                <p className="card-text"><strong>Price:</strong> ₹{e.Price}</p>
              </div>
              <div className="card-footer bg-white d-flex justify-content-between">
                <button className="btn btn-success btn-sm" onClick={() => handleAddToCart(e)}>Add to Cart</button>
                <button className="btn btn-primary btn-sm" onClick={() => setUpdateData(e)}>Update</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Update Form Modal */}
      {updateData && (
        <div className="modal" style={{
          display: 'block',
          position: 'fixed',
          top: '0', left: '0',
          width: '100%', height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}>
          <div className="modal-content" style={{
            position: 'relative',
            margin: 'auto',
            top: '50px',
            padding: '20px',
            backgroundColor: 'white',
            width: '400px'
          }}>
            <h4>Update Product</h4>
            <input
              type="text"
              value={updateData.Productname}
              onChange={(e) => setUpdateData({ ...updateData, Productname: e.target.value })}
              placeholder="Product Name"
              className="form-control mb-2"
            />
            <input
              type="text"
              value={updateData.Description}
              onChange={(e) => setUpdateData({ ...updateData, Description: e.target.value })}
              placeholder="Description"
              className="form-control mb-2"
            />
            <input
              type="number"
              value={updateData.Price}
              onChange={(e) => setUpdateData({ ...updateData, Price: Number(e.target.value) })}
              placeholder="Price"
              className="form-control mb-3"
            />
            <button className="btn btn-success me-2" onClick={handleUpdate}>Save Changes</button>
            <button className="btn btn-secondary" onClick={() => setUpdateData(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Productapi;
