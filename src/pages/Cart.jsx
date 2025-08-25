import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        const res = await axios.get("http://localhost:5000/cart");
        setCart(res.data);
    };

    const removeFromCart = async (id) => {
        await axios.delete(`http://localhost:5000/cart/${id}`);
        fetchCart();
    };

    const checkout = () => {
        navigate("/checkout");
    };

    return (
        <div className="container mt-4">
            <h2>Your Cart</h2>
            {cart.length === 0 ? (
                <p>No items in cart</p>
            ) : (
                <>
                    <ul className="list-group mb-3">
                        {cart.map((c) => (
                            <li className="list-group-item d-flex justify-content-between" key={c.id}>
                                {c.title} - ₹{c.price}
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => removeFromCart(c.id)}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                    <button className="btn btn-success" onClick={checkout}>
                        Proceed to Checkout
                    </button>
                </>
            )}
        </div>
    );
};

export default Cart;
