import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Signup from './Signup'
import Navbar from "./Navbar";
import Navbar1 from "./Navbar1";
import ProductDetails from './ProductDetails';
import Cart from './Cart';
import OrderPage from './OrderPage';
import AddProduct from './AddProduct';
import Productapi from './Productapi';
import AdminOrders from './AdminOrders';


function App() {
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      
<Route path="/admin-dashboard" element={<Navbar1 />}>
  <Route path="add" element={<AddProduct />} />
  <Route path="products" element={<Productapi />} />
  <Route path="orders" element={<AdminOrders />} />
</Route>

        <Route path="/user-dashboard" element={<Navbar />} />
        <Route path="/user-dashboard/product/:id" element={<ProductDetails />} />
         <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<OrderPage />} />
     
      </Routes>
    </Router>
  );
}

export default App;