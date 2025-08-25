import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        const res = await axios.get("http://localhost:5000/cart");
        setCart(res.data);
    };

    const handleCheckout = async () => {
        for (let item of cart) {
            await axios.post("http://localhost:5000/bookings", {
                userName: user.name,
                turfTitle: item.title,
                date: new Date().toLocaleDateString(),
            });
            await axios.delete(`http://localhost:5000/cart/${item.id}`);
        }
        alert("Booking successful!");
        navigate("/user");
    };

    return (
        <div className="container mt-4">
            <h2>Checkout</h2>
            {cart.length === 0 ? (
                <p>No items to checkout</p>
            ) : (
                <>
                    <ul className="list-group mb-3">
                        {cart.map((c) => (
                            <li className="list-group-item" key={c.id}>
                                {c.title} - ₹{c.price}
                            </li>
                        ))}
                    </ul>
                    <button className="btn btn-success" onClick={handleCheckout}>
                        Confirm Booking
                    </button>
                </>
            )}
        </div>
    );
};

export default Checkout;
