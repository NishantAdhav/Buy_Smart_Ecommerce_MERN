import React from 'react';
import {Link,Routes,Route,useNavigate} from 'react-router-dom';
import AddProduct from './AddProduct';
import Productapi from './Productapi';
import {Outlet} from 'react-router-dom';

const Navbar1=()=>
{
    const navigate=useNavigate();

    const handleLogout=()=>
    {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/');

    };
    return (
        <div>
            <nav className="navbar">
                <h1>Flipcart Admin</h1>
                <Link to="/admin-dashboard/add">Add New Product</Link>
                <Link to="/admin-dashboard/products">Display All Products</Link>
                <Link to="/admin-dashboard/orders">Display Orders</Link>
                <button onClick={handleLogout}>Logout</button>
            </nav>
            {/*Declare the correct absolute paths of routing.*/}

            <Routes>
                <Route path="admin-dashboard/add" element={<AddProduct/>}/>
                <Route path="admin-dashboard/products" element={<Productapi/>}/>
                {/*<Route path="admin-dashboard/orders" element={<AdminOrders/>}/>*/}

            </Routes>
            <Outlet/>
        </div>
    );
};
export default Navbar1;