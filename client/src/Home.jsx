import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


export default function Home() {
  const api = 'http://localhost:5000/api/products'

    const [data,setData] = useState([])

    const fetchData = async ()=>{
        const res = await axios.get(`${api}/list`)
        setData(res.data)
    }

    const deleteProduct = async (id) =>  {
      await axios.delete(`${api}/${id}`)
      // refresh list after delete
      fetchData()
    } 
    useEffect(()=>{
    fetchData();
  },[])

  return (
    <div className="container-fluid bg-background d-flex flex-column justify-content-center">
        {/* Top Categories Navbar - Hidden on Mobile */}
      <div className="container bg-white overflow-auto d-flex  justify-content-center align-items-center px-5 my-3 flex-nowrap gap-5"  style={{ fontSize: "14px" }} id="Home-navbar">
        <div className="text-center " style={{ width: "70px" }}>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/e00302d428f5c7be.png?q=100" className="img-fluid" />
          <p>Minutes</p>
        </div>
        <div className="text-center " style={{ width: "70px" }}>
          <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/5f2ee7f883cdb774.png?q=100" className="img-fluid" />
          <p>Mobiles & Tablets</p>
        </div>
        <div className="text-center " style={{ width: "70px" }}>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/128/128/image/ff559cb9d803d424.png?q=100" className="img-fluid" />
          <p>Fashion</p>
        </div>
        <div className="text-center" style={{ width: "70px" }}>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/128/128/image/af646c36d74c4be9.png?q=100" className="img-fluid" />
          <p>Electronics</p>
        </div>
        <div className="text-center" style={{ width: "70px" }}>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/128/128/image/1788f177649e6991.png?q=100" className="img-fluid" />
          <p>Home & Furniture</p>
        </div>
        <div className="text-center" style={{ width: "70px" }}>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/128/128/image/e90944802d996756.jpg?q=100" className="img-fluid" />
          <p>TV & Appliances</p>
        </div>
        <div className="text-center" style={{ width: "70px" }}>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/128/128/image/3c647c2e0d937dc5.png?q=100" className="img-fluid" />
          <p>Flights</p>
        </div>
        <div className="text-center" style={{ width: "70px" }}>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/128/128/image/b3020c99672953b9.png?q=100" className="img-fluid" />
          <p>Beauty & Gift</p>
        </div>
        <div className="text-center" style={{ width: "70px" }}>
          <img src="https://rukminim1.flixcart.com/fk-p-flap/128/128/image/e730a834ad950bae.png?q=100" className="img-fluid" />
          <p>Grocery</p>
        </div>
      </div>
      {/* Carousel */}
      <div id="carouselExampleIndicators" className="carousel slide container p-0 my-2" data-bs-ride="carousel" data-bs-interval="3000">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4"></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active" data-bs-interval="1500">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/076c4f2ee87225d7.jpg?q=60" className="d-block w-100 img-fluid" alt="Slide 1" />
          </div>
          <div className="carousel-item" data-bs-interval="1500">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/5b309e98775e22e4.jpg?q=60" className="d-block w-100 img-fluid" alt="Slide 2" />
          </div>
          <div className="carousel-item" data-bs-interval="1500">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/8ddecd3ef85da64f.jpeg?q=60" className="d-block w-100 img-fluid" alt="Slide 3" />
          </div>
          <div className="carousel-item" data-bs-interval="1500">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/b5e1c1f078a81563.jpg?q=60" className="d-block w-100 img-fluid" alt="Slide 4" />
          </div>
          <div className="carousel-item" data-bs-interval="1500">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/e5ce90a97240ed21.jpeg?q=60" className="d-block w-100 img-fluid" alt="Slide 4" />
          </div>
        </div>

        {/* Prev Button */}
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon " aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        {/* Next Button */}
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Display All Product */}
      <div className='mt-5 d-flex flex-wrap gap-3 mt-4 align-items-center justify-content-center container'>
        {
            data.map((d)=>(
                <div className="card d-flex align-items-center px-3 py-2 over" style={{width:"18rem",height:"400px"}}>
                    <img src={d.imgurl} className="card-img-top img-fluid w-75" style={{ height:"200px"}}  />
                    <div className="card-body d-flex flex-column justify-content-center align-items-center">
                        <h5 className="card-title">{d.name}</h5>
                        <p className="card-text fw-bold">${d.price}</p>
                        <button className='btn btn-primary d-flex align-items-center justify-content-center'>Add to Cart</button>
                        <div className=' d-flex gap-5 mt-3'>
                          <Link to={`/editproduct/${d._id}`} className='btn btn-primary'>Update</Link>
                          <button onClick={() => deleteProduct(d._id)} className='btn btn-primary'>Delete</button>
                        </div>
                    </div>
                </div>
            ))
        }
      </div>


    </div>
  );
}
