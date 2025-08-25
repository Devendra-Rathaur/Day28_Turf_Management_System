import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
    const [turfs, setTurfs] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchTurfs();
    }, []);

    const fetchTurfs = async () => {
        const res = await axios.get("http://localhost:5000/turfs");
        setTurfs(res.data);
    };

    const addToCart = async (turf) => {
        await axios.post("http://localhost:5000/cart", turf);
        alert("Added to cart!");
    };

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div className="container mt-4">
            <h2>User Dashboard</h2>
            <button className="btn btn-danger mb-3" onClick={logout}>
                Logout
            </button>
            <div className="row">
                {turfs.map((t) => (
                    <div className="col-md-4 mb-3" key={t.id}>
                        <div className="card p-3">
                            <h5>{t.title}</h5>
                            <p>{t.location}</p>
                            <p>₹{t.price}</p>
                            <button
                                className="btn btn-primary"
                                onClick={() => addToCart(t)}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserDashboard;
